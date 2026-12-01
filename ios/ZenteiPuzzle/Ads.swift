import AppTrackingTransparency
import GoogleMobileAds
import UIKit
import UserMessagingPlatform

/// 広告(AdMob)。順番: 同意(UMP。法律で要る地域だけ画面が出る)→ トラッキング許可(ATT)→ SDK 開始 → 先読み。
/// - 同意の取得は 8 秒で打ち切り、結果で SDK の開始を止めない(同意の内容は SDK が自分で読んで広告に反映する)。弾幕メーカーと同じ
/// - ATT はアプリが前面に出てから1回だけ(前面になる前に呼ぶとダイアログが出ず、審査で 2.1 になる)
/// - 広告の内容は全年齢(general)。年齢区分 4+ に合わせる
/// - 読み込んだ広告は1時間で期限が切れるので、50分たったものは捨てて読み直す
/// 広告ユニット ID は project.yml のビルド設定(ADMOB_*)から Info.plist 経由で読む。未設定なら Google のテスト用 ID
@MainActor
final class Ads: NSObject, FullScreenContentDelegate, BannerViewDelegate {
    enum RewardOutcome { case earned, closed, noAd }

    /// 広告の表示が始まる / 閉じた ことを Web に伝える(Coordinator が設定する)
    var onPresent: (() -> Void)?
    var onDismiss: ((_ interstitial: Bool) -> Void)?
    /// 欧州などで、設定画面に「広告の同意の設定」を出す必要があるか
    private(set) var privacyOptionsRequired = false
    private(set) var started = false
    private var starting = false

    private var rewarded: RewardedAd?
    private var interstitial: InterstitialAd?
    private var rewardedAt = Date.distantPast
    private var interstitialAt = Date.distantPast
    private var loadingRewarded = false
    private var loadingInterstitial = false
    private var rewardedRetries = 0
    static let adLifetime: TimeInterval = 50 * 60

    private var appOpen: AppOpenAd?
    private var appOpenAt = Date.distantPast
    private var loadingAppOpen = false

    private enum Showing { case none, rewarded, interstitial, appOpen }
    private var showing = Showing.none
    var isShowing: Bool { showing != .none }
    private var earned = false
    private var rewardDone: ((RewardOutcome) -> Void)?

    private static func unit(_ key: String, test: String) -> String {
        if let v = Bundle.main.object(forInfoDictionaryKey: key) as? String, v.hasPrefix("ca-app-pub-") { return v }
        return test
    }
    private var rewardedUnit: String { Self.unit("ADMOB_REWARDED_UNIT_ID", test: "ca-app-pub-3940256099942544/1712485313") }
    /// バナーと起動時の広告は、ID が入っているときだけ使う(空なら出さない。テスト用 ID には落とさない)
    private static func optionalUnit(_ key: String) -> String? {
        guard let v = Bundle.main.object(forInfoDictionaryKey: key) as? String, v.hasPrefix("ca-app-pub-") else { return nil }
        return v
    }
    private var bannerUnit: String? { Self.optionalUnit("ADMOB_BANNER_UNIT_ID") }
    private var appOpenUnit: String? { Self.optionalUnit("ADMOB_APPOPEN_UNIT_ID") }
    private var interstitialUnit: String { Self.unit("ADMOB_INTERSTITIAL_UNIT_ID", test: "ca-app-pub-3940256099942544/4411468910") }

    /// 何度呼んでもよい。開始済みなら、期限切れを捨てて足りない広告を読み込むだけ
    func start() async {
        guard !starting else { return }
        if started { dropExpired(); await loadRewarded(); await loadInterstitial(); await loadAppOpen(); return }
        starting = true
        defer { starting = false }
        await requestConsent()
        await requestTracking()
        MobileAds.shared.requestConfiguration.maxAdContentRating = .general
        await withCheckedContinuation { (c: CheckedContinuation<Void, Never>) in
            MobileAds.shared.start { _ in c.resume() }
        }
        started = true
        await loadRewarded()
        await loadInterstitial()
        await loadAppOpen()
    }

    // MARK: 同意・ATT

    private func requestConsent() async {
        let params = UMPRequestParameters()
        params.tagForUnderAgeOfConsent = false
        let updated = await Self.finishWithin(seconds: 8) { done in
            UMPConsentInformation.sharedInstance.requestConsentInfoUpdate(with: params) { error in done(error == nil) }
        }
        if updated, let vc = Self.topViewController() {
            await withCheckedContinuation { (c: CheckedContinuation<Void, Never>) in
                UMPConsentForm.loadAndPresentIfRequired(from: vc) { _ in c.resume() }
            }
        }
        privacyOptionsRequired = UMPConsentInformation.sharedInstance.privacyOptionsRequirementStatus == .required
    }

    /// 設定画面の「広告の同意の設定」
    func presentPrivacyOptions() {
        guard let vc = Self.topViewController() else { return }
        UMPConsentForm.presentPrivacyOptionsForm(from: vc) { _ in }
    }

    private func requestTracking() async {
        guard ATTrackingManager.trackingAuthorizationStatus == .notDetermined else { return }
        // アプリが前面に出るまで待つ(最大10秒ほど)
        for _ in 0..<30 where UIApplication.shared.applicationState != .active { try? await Task.sleep(nanoseconds: 300_000_000) }
        try? await Task.sleep(nanoseconds: 500_000_000)   // 同意の画面が閉じきるのを待つ
        _ = await ATTrackingManager.requestTrackingAuthorization()
    }

    // MARK: 読み込み

    private func dropExpired() {
        guard showing == .none else { return }
        if rewarded != nil, Date().timeIntervalSince(rewardedAt) > Self.adLifetime { rewarded = nil }
        if appOpen != nil, Date().timeIntervalSince(appOpenAt) > 3.5 * 3600 { appOpen = nil }   // 起動時の広告の期限は4時間
        if interstitial != nil, Date().timeIntervalSince(interstitialAt) > Self.adLifetime { interstitial = nil }
    }

    func loadRewarded() async {
        guard started, rewarded == nil, !loadingRewarded else { return }
        loadingRewarded = true
        defer { loadingRewarded = false }
        let ad: RewardedAd? = await withCheckedContinuation { c in
            RewardedAd.load(with: rewardedUnit, request: Request()) { ad, _ in c.resume(returning: ad) }
        }
        ad?.fullScreenContentDelegate = self
        rewarded = ad
        rewardedAt = Date()
        if ad == nil {
            // 在庫が少ないときに「動画がない」が続かないよう、間をあけて読み直す(30秒・60秒…最大5分)
            rewardedRetries += 1
            let wait = UInt64(min(300, 30 * rewardedRetries)) * 1_000_000_000
            Task { [weak self] in try? await Task.sleep(nanoseconds: wait); await self?.loadRewarded() }
        } else {
            rewardedRetries = 0
        }
    }

    func loadInterstitial() async {
        guard started, interstitial == nil, !loadingInterstitial else { return }
        loadingInterstitial = true
        defer { loadingInterstitial = false }
        let ad: InterstitialAd? = await withCheckedContinuation { c in
            InterstitialAd.load(with: interstitialUnit, request: Request()) { ad, _ in c.resume(returning: ad) }
        }
        ad?.fullScreenContentDelegate = self
        interstitial = ad
        interstitialAt = Date()
    }

    func loadAppOpen() async {
        guard started, appOpen == nil, !loadingAppOpen, let unit = appOpenUnit else { return }
        loadingAppOpen = true
        defer { loadingAppOpen = false }
        let ad: AppOpenAd? = await withCheckedContinuation { c in
            AppOpenAd.load(with: unit, request: Request()) { ad, _ in c.resume(returning: ad) }
        }
        ad?.fullScreenContentDelegate = self
        appOpen = ad
        appOpenAt = Date()
    }

    // MARK: 表示

    /// アプリに戻ってきたときの広告(App Open)。読み込めていて出せたら true
    func showAppOpen() -> Bool {
        guard started, showing == .none else { return false }
        dropExpired()
        guard let ad = appOpen, let vc = Self.topViewController() else { return false }
        showing = .appOpen
        ad.present(from: vc)
        return true
    }

    // MARK: 下の帯(バナー)

    /// 帯の高さが変わった(0 = 消えた)。Web はその分だけ下をあける
    var onBanner: ((CGFloat) -> Void)?
    private var banner: BannerView?
    private var bannerLoaded = false
    private var bannerWanted = false

    /// 画面の下に帯を出す / 隠す。親(WebView)の上に重ねる。隠すときも作り直さない(読み込みのむだを防ぐ)
    func setBanner(_ on: Bool, in host: UIView) {
        bannerWanted = on
        guard started, let unit = bannerUnit else { return }
        if on, banner == nil {
            let v = BannerView(adSize: currentOrientationAnchoredAdaptiveBanner(width: host.bounds.width))
            v.adUnitID = unit
            v.rootViewController = host.window?.rootViewController
            v.delegate = self
            v.translatesAutoresizingMaskIntoConstraints = false
            v.isHidden = true
            host.addSubview(v)
            NSLayoutConstraint.activate([
                v.centerXAnchor.constraint(equalTo: host.centerXAnchor),
                v.bottomAnchor.constraint(equalTo: host.safeAreaLayoutGuide.bottomAnchor),
            ])
            banner = v
            v.load(Request())
        }
        refreshBanner()
    }

    /// 買い切り・プランを買ったとき: 帯を外す
    func removeBanner() {
        banner?.removeFromSuperview()
        banner = nil
        bannerLoaded = false
        onBanner?(0)
    }

    private func refreshBanner() {
        guard let banner else { return }
        banner.isHidden = !(bannerWanted && bannerLoaded)
        onBanner?(bannerLoaded ? banner.bounds.height : 0)
    }

    nonisolated func bannerViewDidReceiveAd(_ bannerView: BannerView) {
        Task { @MainActor in
            self.bannerLoaded = true
            self.banner?.layoutIfNeeded()
            self.refreshBanner()
        }
    }
    nonisolated func bannerView(_ bannerView: BannerView, didFailToReceiveAdWithError error: Error) {
        Task { @MainActor in self.refreshBanner() }   // SDK が自動で読み直す。前に出た広告があれば、そのまま
    }

    /// リワード広告。読み込めていなければ最大6秒だけ読み込みを待ち、だめなら .noAd
    func showRewarded() async -> RewardOutcome {
        if !started { await start() }   // 最初の3問の間に頼まれたとき
        guard started, showing == .none else { return .noAd }
        dropExpired()
        if rewarded == nil {
            _ = await Self.finishWithin(seconds: 6) { [weak self] done in
                Task { @MainActor in await self?.loadRewarded(); done(self?.rewarded != nil) }
            }
        }
        guard let ad = rewarded, let vc = Self.topViewController() else { return .noAd }
        earned = false
        showing = .rewarded
        return await withCheckedContinuation { c in
            rewardDone = { c.resume(returning: $0) }
            ad.present(from: vc) { [weak self] in self?.earned = true }
        }
    }

    /// 全画面広告。読み込めていて出せたら true(閉じるまで待たない。閉じたら onDismiss)
    func showInterstitial() -> Bool {
        guard started, showing == .none else { return false }
        dropExpired()
        guard let ad = interstitial, let vc = Self.topViewController() else {
            Task { await loadInterstitial() }
            return false
        }
        showing = .interstitial
        ad.present(from: vc)
        return true
    }

    // MARK: FullScreenContentDelegate

    nonisolated func adWillPresentFullScreenContent(_ ad: FullScreenPresentingAd) {
        Task { @MainActor in self.onPresent?() }
    }
    nonisolated func adDidDismissFullScreenContent(_ ad: FullScreenPresentingAd) {
        Task { @MainActor in await self.finish(failed: false) }
    }
    nonisolated func ad(_ ad: FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) {
        Task { @MainActor in await self.finish(failed: true) }
    }

    private func finish(failed: Bool) async {
        let was = showing
        showing = .none
        switch was {
        case .interstitial:
            interstitial = nil
            onDismiss?(true)
            await loadInterstitial()
        case .rewarded:
            rewarded = nil
            onDismiss?(false)
            let done = rewardDone
            rewardDone = nil
            done?(failed ? .noAd : earned ? .earned : .closed)
            await loadRewarded()
        case .appOpen:
            appOpen = nil
            onDismiss?(false)
            await loadAppOpen()
        case .none:
            break
        }
    }

    // MARK: 道具

    /// 終わりの合図(done)が来るか、時間切れまで待つ。時間切れなら false
    private static func finishWithin(seconds: Double, _ body: (@escaping (Bool) -> Void) -> Void) async -> Bool {
        await withCheckedContinuation { (c: CheckedContinuation<Bool, Never>) in
            var finished = false
            let finish: (Bool) -> Void = { value in
                DispatchQueue.main.async {
                    guard !finished else { return }
                    finished = true
                    c.resume(returning: value)
                }
            }
            body(finish)
            DispatchQueue.main.asyncAfter(deadline: .now() + seconds) { finish(false) }
        }
    }

    static func topViewController() -> UIViewController? {
        let scene = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first { $0.activationState == .foregroundActive }
        var vc = scene?.windows.first(where: \.isKeyWindow)?.rootViewController
        while let presented = vc?.presentedViewController { vc = presented }
        return vc
    }
}
