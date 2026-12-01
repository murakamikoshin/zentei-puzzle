import GoogleMobileAds
import UIKit

// 広告 SDK の新旧の名前の違いをここで吸収する(弾幕メーカーと同じ)。
// - 提出用(Xcode Cloud の Xcode 26)は SDK 13。アプリのコードは SDK 12 以降の名前(MobileAds・RewardedAd など)で書く
// - この Mac の Xcode 15.2 では SDK 13 がビルドできないので、tools/check_ios_build.sh が SDK 11.2.0 に差し替えて確認する。
//   そのときだけ下の置き換えが効く
#if !compiler(>=6.0)
typealias MobileAds = GADMobileAds
typealias Request = GADRequest
typealias RewardedAd = GADRewardedAd
typealias InterstitialAd = GADInterstitialAd
typealias FullScreenContentDelegate = GADFullScreenContentDelegate
typealias FullScreenPresentingAd = GADFullScreenPresentingAd
typealias AppOpenAd = GADAppOpenAd
typealias BannerView = GADBannerView
typealias BannerViewDelegate = GADBannerViewDelegate

extension GADMobileAds {
    static var shared: GADMobileAds { sharedInstance() }
}

extension GADRewardedAd {
    static func load(with adUnitID: String, request: GADRequest?, completionHandler: @escaping (GADRewardedAd?, Error?) -> Void) {
        load(withAdUnitID: adUnitID, request: request, completionHandler: completionHandler)
    }
    func present(from viewController: UIViewController?, userDidEarnRewardHandler: @escaping () -> Void) {
        present(fromRootViewController: viewController, userDidEarnRewardHandler: userDidEarnRewardHandler)
    }
}

extension GADAppOpenAd {
    static func load(with adUnitID: String, request: GADRequest?, completionHandler: @escaping (GADAppOpenAd?, Error?) -> Void) {
        load(withAdUnitID: adUnitID, request: request, completionHandler: completionHandler)
    }
    func present(from viewController: UIViewController?) {
        present(fromRootViewController: viewController)
    }
}

func currentOrientationAnchoredAdaptiveBanner(width: CGFloat) -> GADAdSize {
    GADCurrentOrientationAnchoredAdaptiveBannerAdSizeWithWidth(width)
}

extension GADInterstitialAd {
    static func load(with adUnitID: String, request: GADRequest?, completionHandler: @escaping (GADInterstitialAd?, Error?) -> Void) {
        load(withAdUnitID: adUnitID, request: request, completionHandler: completionHandler)
    }
    func present(from viewController: UIViewController?) {
        present(fromRootViewController: viewController)
    }
}
#endif
