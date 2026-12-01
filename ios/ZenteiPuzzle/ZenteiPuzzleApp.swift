import SwiftUI
import WebKit
import StoreKit
import SafariServices
import AVFoundation

// ゲーム本体は同梱の index.html。ここは表示と、ネイティブの機能(共有・振動・広告・課金・レビュー依頼)の橋渡しだけを受け持つ。
// 広告(AdMob・UMP・ATT)は Ads.swift。
//
// Web → ネイティブ: window.webkit.messageHandlers.native.postMessage({type: ...})
//   share {text} / haptic {kind} / rewarded {for: hint|continue|streak|star|skip|arch|pack|time|ex} / cleared {mode, review} / breakpoint / over {n}
//   view {name, banner} 今の画面(バナーを出すか) / plans 値段をもう一度ほしい / manage サブスクの管理
//   purchase {id?: 'hints10'|'monthly'|'yearly'|'lifetime'|'ex'} / hintsDone {tx} / restore / review / writeReview / open {what: privacy|contact|terms} / privacyOptions / save {data}
// ネイティブ → Web: window.onNative({...})
//   {type:'rewarded', ok:Bool, reason?:'noad'}  ← rewarded には必ず返事をする(返さないとWeb側が20秒待つ)
//   {type:'premium', on:Bool, pass:Bool, sub:Bool, ex:Bool} / {type:'product', price, hintsPrice, plans:{y,ym,m,life,ex,trial}} / {type:'banner', h:Number} / {type:'purchaseEnd', pending?:true} / {type:'restoreNone'}
//   {type:'hints', n:10, tx:String} ヒント10個が買えた(Web は足したら hintsDone {tx} を返す。同じ tx は二重に足さない)
//   {type:'pause'} 広告を出す直前 / {type:'resume', interstitial?:true} 広告を閉じたあと(全画面広告なら interstitial:true)
//   rewarded への返事は1回の依頼につき1回だけ / {type:'privacyOptions', on:Bool}

enum Config {
    static let premiumProductID = "com.koshin.zentei.premium"   // TODO: App Store Connect の App内課金ID に合わせる
    static let hintsProductID = "com.koshin.zentei.hints10"      // 消耗型「ヒント10個」(¥160)
    // 前提パス(2026-12)。App Store Connect に商品を作るまでは、アプリに出ない
    static let monthlyProductID = "com.koshin.zentei.pass.monthly"     // 自動更新 1か月
    static let yearlyProductID = "com.koshin.zentei.pass.yearly"       // 自動更新 1年(7日間無料)
    static let lifetimeProductID = "com.koshin.zentei.pass.lifetime"   // 非消耗型「ずっと使える前提パス」
    static let allProductIDs = [premiumProductID, hintsProductID, monthlyProductID, yearlyProductID, lifetimeProductID, exProductID]
    static let exProductID = "com.koshin.zentei.ex1"                 // 非消耗型「EX 50問」
    static let termsURL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"   // Apple の標準使用許諾契約
    static let appStoreID = "6840276053"                        // App Store Connect のアプリ ID(「1+1=4 前提パズル」)
    static let privacyURL = "https://koshinstudio.com/zentei/privacy/"   // web/app.js の CONFIG と同じもの
    static let contactURL = "https://koshinstudio.com/zentei/contact/"
}

@main
struct ZenteiPuzzleApp: App {
    init() {
        // 消音スイッチに従い、ほかのアプリの音楽とも混ざる
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
    }
    var body: some Scene {
        WindowGroup {
            GameView().ignoresSafeArea()
        }
    }
}

struct GameView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        // BGM を継ぎ目なくループさせるため、同じフォルダの bgm.mp3 を JS(XHR) から読めるようにする。
        // 審査で問題になる場合は WKURLSchemeHandler(app://) で配る形に替える。読めなくても audio タグで鳴る
        config.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")
        let ucc = config.userContentController
        ucc.add(context.coordinator, name: "native")
        // 端末の言語・「文字を大きく」・保存データの控えを、ページより先に渡す
        // 言語は端末の第1言語(Info.plist の CFBundleLocalizations が無くても正しく取れるように)。Web側で7言語に振り分ける
        let lang = Locale.preferredLanguages.first ?? "en"
        let large = UIApplication.shared.preferredContentSizeCategory >= .extraExtraLarge
        // localStorage はiOSに消されることがあるので、UserDefaults に控えを持っておき、消えていたらそこから戻す
        let saved = UserDefaults.standard.string(forKey: "zentei-save") ?? ""
        let boot = "window.__appLang = \(jsString(lang)); window.__largeText = \(large ? "true" : "false"); window.__savedState = \(jsString(saved));"
        ucc.addUserScript(WKUserScript(source: boot, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []

        let web = WKWebView(frame: .zero, configuration: config)
        web.scrollView.bounces = false
        web.scrollView.isScrollEnabled = false
        web.scrollView.contentInsetAdjustmentBehavior = .never   // 余白は Web 側の safe-area で取る
        web.isOpaque = false
        web.backgroundColor = .clear
        web.navigationDelegate = context.coordinator
        #if DEBUG
        if #available(iOS 16.4, *) { web.isInspectable = true }
        #endif
        context.coordinator.web = web
        // index.html(と bgm.mp3)はプロジェクト直下に「ファイルとして」追加する(フォルダ参照にしない)
        if let url = Bundle.main.url(forResource: "index", withExtension: "html") {
            web.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        } else {
            web.loadHTMLString("<h1 style='font:20px sans-serif;padding:40px'>index.html が同梱されていません</h1>", baseURL: nil)
        }
        return web
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    @MainActor
    final class Coordinator: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
        weak var web: WKWebView?
        private let store = Store()
        private let ads = Ads()
        private var pageReady = false
        private let defaults = UserDefaults.standard
        private var adReady = false
        private var leftAt: Date?
        private var viewName = "home"
        private var bannerWanted = false
        // 前回の全画面広告の時刻は保存しておく(起動し直してすぐに出さない)
        private var lastFullscreenAd: Date {
            get { UserDefaults.standard.object(forKey: "lastFullscreenAd") as? Date ?? .distantPast }
            set { UserDefaults.standard.set(newValue, forKey: "lastFullscreenAd") }
        }
        private var lastRewardedAd = Date.distantPast

        override init() {
            super.init()
            store.onChange = { [weak self] in self?.sendPremium() }
            ads.onBanner = { [weak self] h in self?.send("{type:'banner',h:\(Int(h.rounded(.up)))}") }
            store.onHints = { [weak self] tx in self?.send("{type:'hints',n:10,tx:\(jsString(tx))}") }
            // 広告が画面をおおう間は Web を止める(BGM・二度押し)。resume は閉じたときと表示に失敗したときの両方で届く
            ads.onPresent = { [weak self] in self?.send("{type:'pause'}") }
            ads.onDismiss = { [weak self] interstitial in self?.send(interstitial ? "{type:'resume',interstitial:true}" : "{type:'resume'}") }
            // 前面に戻ったら、始められていなかった広告をやり直し、期限切れを読み直す
            NotificationCenter.default.addObserver(self, selector: #selector(appDidEnterBackground), name: UIApplication.didEnterBackgroundNotification, object: nil)
            NotificationCenter.default.addObserver(self, selector: #selector(appDidBecomeActive), name: UIApplication.didBecomeActiveNotification, object: nil)
        }

        @objc private func appDidBecomeActive() {
            startAds()
            showAppOpenIfDue()
            guard pageReady else { return }
            // サブスクの期限切れ・別の端末での購入を反映する
            Task {
                let before = (store.isPremium, store.isPass, store.ownsEx)
                await store.refresh()
                if before != (store.isPremium, store.isPass, store.ownsEx) { sendPremium() }
            }
        }
        @objc private func appDidEnterBackground() { leftAt = Date() }

        /// 戻ってきたときの広告。10分以上離れていて、ホームにいて、15問より多く解いた人に、4時間に1回まで。問題の途中では出さない
        private func showAppOpenIfDue() {
            let now = Date()
            guard let left = leftAt, now.timeIntervalSince(left) > 600, viewName == "home", !store.isPremium,
                  defaults.integer(forKey: "totalClears") > 15,
                  now.timeIntervalSince(lastFullscreenAd) > 120,
                  now.timeIntervalSince(defaults.object(forKey: "lastAppOpenAd") as? Date ?? .distantPast) > 4 * 3600 else { return }
            leftAt = nil
            guard ads.showAppOpen() else { return }
            defaults.set(now, forKey: "lastAppOpenAd")
            lastFullscreenAd = now
        }

        private func sendPremium() {
            if store.isPremium { ads.removeBanner() }
            send("{type:'premium',on:\(store.isPremium),pass:\(store.isPass),sub:\(store.isSubscription),ex:\(store.ownsEx)}")
        }

        /// 広告の準備(同意 → ATT → SDK 開始)。買い切りの人には何もしない。何度呼んでもよい
        /// 最初の3問を解くまでは始めない(遊ぶ前に許可を聞かない。どのみち広告は出ない)。動画を頼まれたら、その場で始める
        private func startAds() {
            guard pageReady, !store.isPremium, defaults.integer(forKey: "totalClears") >= 3 else { return }
            Task {
                await ads.start()
                updateBanner()
                if ads.privacyOptionsRequired { send("{type:'privacyOptions',on:true}") }
            }
        }

        private func updateBanner() {
            guard let web = web else { return }
            ads.setBanner(bannerWanted && !store.isPremium, in: web)
        }

        private func send(_ js: String) {
            web?.evaluateJavaScript("window.onNative && window.onNative(\(js))", completionHandler: nil)
        }
        private var root: UIViewController? { web?.window?.rootViewController }

        // MARK: ページの読み込みが終わったら、購入状態と値段を渡す(保存データは信用しない)
        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            Task {
                await store.refresh()
                sendPremium()
                send(await store.productMessage())
                store.flushHints()   // 前回受け取り損ねたヒント購入を渡す
                pageReady = true
                startAds()
            }
        }
        // 外部へのリンクはアプリ内で開かず、Safari の画面で開く
        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction) async -> WKNavigationActionPolicy {
            if let url = navigationAction.request.url, url.scheme == "https" || url.scheme == "http" {
                openSafari(url); return .cancel
            }
            return .allow
        }
        // 何かのはずみでWebの処理が落ちたら読み直す(真っ白のままにしない)
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { webView.reload() }

        private func openSafari(_ url: URL) {
            guard let root = root else { return }
            root.present(SFSafariViewController(url: url), animated: true)
        }

        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            guard let body = message.body as? [String: Any], let type = body["type"] as? String else { return }
            switch type {
            case "share":
                guard let text = body["text"] as? String, let web = web, let root = root else { return }
                let sheet = UIActivityViewController(activityItems: [text], applicationActivities: nil)
                sheet.popoverPresentationController?.sourceView = web
                sheet.popoverPresentationController?.sourceRect = CGRect(x: web.bounds.midX, y: web.bounds.maxY - 80, width: 1, height: 1)
                root.present(sheet, animated: true)

            case "haptic":
                UINotificationFeedbackGenerator().notificationOccurred((body["kind"] as? String) == "error" ? .error : .success)

            case "rewarded":
                // body["for"] は "hint" / "continue" / "streak"。返事は1回の依頼につき必ず1回
                guard !ads.isShowing else { send("{type:'rewarded',ok:false}"); return }
                Task {
                    let outcome = await ads.showRewarded()
                    if outcome != .noAd { lastRewardedAd = Date() }
                    switch outcome {
                    case .earned: send("{type:'rewarded',ok:true}")
                    case .closed: send("{type:'rewarded',ok:false}")
                    case .noAd: send("{type:'rewarded',ok:false,reason:'noad'}")   // 在庫なし・機内モード・読み込み失敗
                    }
                }

            case "cleared":
                // 全画面広告を出す「権利」だけ決める。出すのは次の区切り(breakpoint = 「つぎへ」を押したとき)。
                // premium・今日の1問・評価を頼んだクリアでは出さない。最初の8問は出さず、3問に1回。
                guard !store.isPremium, (body["mode"] as? String) != "daily" else { return }
                let total = defaults.integer(forKey: "totalClears") + 1
                let since = defaults.integer(forKey: "clearsSinceAd") + 1
                defaults.set(total, forKey: "totalClears"); defaults.set(since, forKey: "clearsSinceAd")
                if (body["review"] as? Bool) == true { adReady = false; return }
                adReady = total > 8 && since >= 3
                if total == 3 { startAds() }

            case "breakpoint":
                // 「つぎへ」を押した瞬間。作業の途中ではなく区切りで出す(AdMob の禁止事項「予期しない表示」を避ける)
                let now = Date()
                guard adReady, !store.isPremium,
                      now.timeIntervalSince(lastFullscreenAd) > 75,
                      now.timeIntervalSince(lastRewardedAd) > 60 else { return }
                // 読み込めていなければ adReady を残し、次の区切りで出す。pause / resume は Ads が送る
                guard ads.showInterstitial() else { return }
                adReady = false
                defaults.set(0, forKey: "clearsSinceAd")
                lastFullscreenAd = now

            case "over":
                break   // エンドレスの終わり。全画面広告を「終わったとき」にまとめる場合はここで出す(オーナーの判断)

            case "view":
                viewName = body["name"] as? String ?? ""
                bannerWanted = body["banner"] as? Bool ?? false
                updateBanner()

            case "plans":
                Task { send(await store.productMessage()) }

            case "manage":
                if let scene = web?.window?.windowScene { Task { try? await AppStore.showManageSubscriptions(in: scene) } }

            case "purchase":
                if (body["id"] as? String) == "hints10" {
                    Task {
                        switch await store.purchase(Config.hintsProductID) {
                        case .restoredOrPurchased: break                                   // {type:'hints'} が届く
                        case .pending: send("{type:'purchaseEnd',pending:true}")
                        default: send("{type:'purchaseEnd'}")
                        }
                    }
                    return
                }
                let ids = ["monthly": Config.monthlyProductID, "yearly": Config.yearlyProductID, "lifetime": Config.lifetimeProductID, "ex": Config.exProductID]
                let id = ids[body["id"] as? String ?? ""] ?? Config.premiumProductID
                Task {
                    switch await store.purchase(id) {
                    case .restoredOrPurchased: sendPremium()
                    case .pending: send("{type:'purchaseEnd',pending:true}")   // 承認待ち(ファミリー共有の承認など)。承認されたら Transaction.updates で premium が届く
                    default: send("{type:'purchaseEnd'}")
                    }
                }

            case "hintsDone":
                // Web がヒントを足し終えた。ここで取引を完了する(足す前に落ちても、次の起動でもう一度渡せる)
                // Web は先に save(控え)を送ってから hintsDone を送る。メッセージは順番どおり届くので、控えが UserDefaults に入ってから finish になる
                if let tx = body["tx"] as? String { Task { await store.finishHints(tx) } }

            case "restore":
                Task {
                    let ok = await store.restore()
                    if store.isPremium || store.ownsEx { sendPremium() } else if ok { send("{type:'restoreNone'}") } else { send("{type:'purchaseEnd'}") }   // サインインを取り消したときは何も言わない
                }

            case "review":
                // Web側が「気分のいい瞬間」と判断したときだけ届く。表示するかはiOSが決める(1年に3回まで)
                if let scene = web?.window?.windowScene {
                    if #available(iOS 16.0, *) { AppStore.requestReview(in: scene) } else { SKStoreReviewController.requestReview(in: scene) }
                }

            case "save":
                // 保存データの控え(Web側が300msまとめて送る)。上限を超える大きさは無視
                if let data = body["data"] as? String, data.utf8.count < 200_000 { defaults.set(data, forKey: "zentei-save") }

            case "writeReview":
                if let url = URL(string: "https://apps.apple.com/app/id\(Config.appStoreID)?action=write-review") { UIApplication.shared.open(url) }

            case "open":
                let what = body["what"] as? String
                let s = what == "privacy" ? Config.privacyURL : what == "contact" ? Config.contactURL : what == "terms" ? Config.termsURL : nil
                if let s = s, let url = URL(string: s) { openSafari(url) }

            case "privacyOptions":
                ads.presentPrivacyOptions()

            default:
                break
            }
        }
    }
}

// JSに文字列を安全に埋め込む(JSON文字列としてエスケープ)
func jsString(_ s: String) -> String {
    guard let d = try? JSONSerialization.data(withJSONObject: [s]), let a = String(data: d, encoding: .utf8) else { return "\"\"" }
    return String(a.dropFirst().dropLast())
}

// MARK: - 課金(StoreKit 2)
// 買い切り「広告なし＋ヒント使い放題」/ 前提パス(1年・1か月の自動更新、ずっと使える買い切り)/ ヒント10個(消耗型)
@MainActor
final class Store {
    enum Result { case restoredOrPurchased, cancelled, pending, failed }
    /// 広告なし・ヒント使い放題(買い切りか、前提パスを持っている)
    private(set) var isPremium = false
    /// 前提パス(自動更新の期間中か、ずっと使える買い切り)
    private(set) var isPass = false
    /// EX 50問(買い切り)
    private(set) var ownsEx = false
    /// 前提パスが自動更新のもの(「プランを管理」を出す)
    private(set) var isSubscription = false
    var onChange: (() -> Void)?
    private var products: [String: Product] = [:]
    private var buying = false
    private var updates: Task<Void, Never>?

    /// ヒント10個(消耗型)。Web に渡して「足した」と返事が来るまで finish しない
    var onHints: ((String) -> Void)?
    private var pendingHints: [String: StoreKit.Transaction] = [:]

    init() {
        // 更新・返金・家族共有の取り消し・別の端末での購入・承認待ちだった購入を拾う
        updates = Task { [weak self] in
            for await update in StoreKit.Transaction.updates {
                if case .verified(let t) = update, t.productID == Config.hintsProductID { self?.deliver(t); continue }
                if case .verified(let t) = update { await t.finish() }
                await self?.refresh()
                self?.onChange?()
            }
        }
    }

    func refresh() async {
        var owned = false, life = false, sub = false, ex = false
        for await entitlement in StoreKit.Transaction.currentEntitlements {
            guard case .verified(let t) = entitlement, t.revocationDate == nil else { continue }
            switch t.productID {
            case Config.premiumProductID: owned = true
            case Config.lifetimeProductID: life = true
            case Config.exProductID: ex = true
            case Config.monthlyProductID, Config.yearlyProductID: sub = true
            default: break
            }
        }
        isPass = life || sub
        ownsEx = ex
        isSubscription = sub
        isPremium = owned || isPass
    }

    /// 商品の情報。まだ App Store Connect に無い商品は入らない(Web はその商品を出さない)
    func load() async {
        guard products.count < Config.allProductIDs.count else { return }
        for p in (try? await Product.products(for: Config.allProductIDs)) ?? [] { products[p.id] = p }
    }

    private func price(_ id: String) -> String { products[id]?.displayPrice ?? "" }

    /// Web に渡す値段の一覧(JS のオブジェクト)
    func productMessage() async -> String {
        await load()
        var perMonth = "", trial = 0
        if let y = products[Config.yearlyProductID] {
            perMonth = (y.price / 12).formatted(y.priceFormatStyle)
            // 無料期間は、まだ使っていない人にだけ見せる
            if let sub = y.subscription, let offer = sub.introductoryOffer, offer.paymentMode == .freeTrial, await sub.isEligibleForIntroOffer {
                switch offer.period.unit {
                case .day: trial = offer.period.value
                case .week: trial = offer.period.value * 7
                case .month: trial = offer.period.value * 30
                default: trial = 0
                }
            }
        }
        return "{type:'product',price:\(jsString(price(Config.premiumProductID))),hintsPrice:\(jsString(price(Config.hintsProductID)))," +
            "plans:{y:\(jsString(price(Config.yearlyProductID))),ym:\(jsString(perMonth)),m:\(jsString(price(Config.monthlyProductID))),life:\(jsString(price(Config.lifetimeProductID))),ex:\(jsString(price(Config.exProductID))),trial:\(trial)}}"
    }

    func purchase(_ id: String) async -> Result {
        guard !buying else { return .failed }
        buying = true; defer { buying = false }
        if products[id] == nil { await load() }
        guard let product = products[id] else { return .failed }
        do {
            switch try await product.purchase() {
            case .success(let verification):
                guard case .verified(let t) = verification else { return .failed }
                if id == Config.hintsProductID { deliver(t); return .restoredOrPurchased }
                await t.finish(); await refresh()
                return (id == Config.exProductID ? ownsEx : isPremium) ? .restoredOrPurchased : .failed
            case .pending: return .pending
            case .userCancelled: return .cancelled
            @unknown default: return .failed
            }
        } catch { return .failed }
    }

    private func deliver(_ t: StoreKit.Transaction) {
        guard t.revocationDate == nil else { Task { await t.finish() }; return }
        pendingHints[String(t.id)] = t
        onHints?(String(t.id))
    }

    /// 起動時: 完了していないヒント購入をもう一度 Web に渡す(Web は同じ取引IDを二重に足さない)
    func flushHints() {
        Task {
            var sent = Set<String>()
            for await u in StoreKit.Transaction.unfinished { if case .verified(let t) = u, t.productID == Config.hintsProductID { deliver(t); sent.insert(String(t.id)) } }
            for id in pendingHints.keys where !sent.contains(id) { onHints?(id) }   // 起動直後(ページの読み込み前)に届いていた分
        }
    }

    func finishHints(_ id: String) async {
        if let t = pendingHints.removeValue(forKey: id) { await t.finish() }
    }

    /// 復元。サインインの取り消し・失敗なら false
    func restore() async -> Bool {
        var ok = true
        do { try await AppStore.sync() } catch { ok = false }
        await refresh()
        return ok
    }
}
