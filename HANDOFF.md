# Claude Code への引き継ぎ（1+1=4 前提パズル）

> 2026-11 改訂: 式に × と − を追加（条件カード「足し算／かけ算／ひき算のとき」、効果カードは「答えが〜」の言い方に）、出題の偏り止め。ホーム一新・前提ノート・前提検定（タイムアタック）・ヒント10個（消耗型）・章クリアの演出・BGM の継ぎ目なしループを追加した。**方針と理由は `docs/STRATEGY.md`**。中身を変えるときは先に読むこと。

ゲーム本体（web/）は完成・検査済み。残りは iOS の外枠の仕上げ・ビルド・ストア申請。
この文書の順に進めれば出せる状態になる。各項目の「完了の条件」を満たしたら次へ。

> **2026-12-01: 1.1（収益・ASO・SEO の強化）**。方針は `docs/MONETIZE.md`。1.0 は 11-30 に公開済み。§2 の全画面広告の頻度と、ATT を出すタイミング（起動直後 → 3問解いたあと）は 1.1 で変わった。残りは §11

## 0. 前提
- オーナーの Mac は 2017年製・Xcode 15.2。App Store 提出には Xcode 26（iOS 26 SDK）が必要なので、手元ではビルドできない
- 提出用のビルドは GitHub Actions（`.github/workflows/testflight.yml`、Xcode 26）で作って TestFlight に送る。リポジトリが公開なので Actions は無料（2026-11 にオーナーが決定。Xcode Cloud は使わない）
- 確認は TestFlight の実機で行う
- web/ を直したら必ず `./tools/build.sh` → `node web/test.js` → `python3 tests/e2e.py`（両方「全部OK」）。`web/stages.js`・乱数の種・保存キーは変えない

## 0.5 オーナー本人にしかできない手続き（先に済ませる。ないと審査で落ちる）
- App Store Connect →「ビジネス」で **有料App契約** に同意し、税務情報（W-8BEN 等）と銀行口座を登録する。これが「有効」になるまで StoreKit から商品が取れず、購入ボタンが失敗する（審査で「App内課金が動かない」としてリジェクトされる）
- App Store Small Business Program に申請
- AdMob アカウント作成、アプリ登録（まずは「ストア未公開」で登録）、ad unit を2つ（リワード・インタースティシャル）
- koshinstudio.com に プライバシーポリシー・お問い合わせ・app-ads.txt を置く（§5）

## 1. Xcode プロジェクトを作る
1. iOS App（SwiftUI）、Bundle ID は `com.koshin.zentei`（App内課金IDの頭と合わせる）、最低 iOS 15
2. `ios/ZenteiPuzzle/ZenteiPuzzleApp.swift` で自動生成の App を置き換える。`PrivacyInfo.xcprivacy` も追加
3. `web/index.html` と `bgm.mp3`（オーナーが選ぶ。§8）をプロジェクト直下に「ファイルとして」追加（Copy Bundle Resources に入っていること）
4. Deployment: iPhone のみ、縦向き固定（Portrait のみ）、Requires full screen
5. Info.plist:
   - `CFBundleLocalizations` = ja, en, zh-Hans, zh-Hant, ko, es, pt
   - 翻訳は `InfoPlist.xcstrings` を作って7言語分入れる（`NSUserTrackingUsageDescription` と `CFBundleDisplayName`）。これが無いと日本の人にもATTの説明が英語で出る
   - `CFBundleDisplayName`（ホーム画面の名前）は全言語「1+1=4」（短く、どの言語でも通じる）
   - `ITSAppUsesNonExemptEncryption` = NO
   - `GADApplicationIdentifier`、`SKAdNetworkItems`（Google の最新リスト）、`NSUserTrackingUsageDescription`（7言語。例 ja「広告を最適化するために使います。許可しなくても遊べます」）
- 完了の条件: GitHub Actions で Archive が通り、TestFlight で起動してステージ1が遊べる。Swift の警告・エラーなし（Swift 6 の並行性チェックで怒られたら Coordinator の @MainActor まわりを直す。`decidePolicyFor` が iOS 26 SDK で「ほぼ一致」の警告になったら、SDK のシグネチャに合わせる）

## 2. AdMob / UMP / ATT（Swift の `TODO(AdMob)` を埋める）
- SDK: Google Mobile Ads（SPM）。UMP は同梱
- 起動時の順番: UMP の同意情報を更新 → 必要ならフォーム → **アプリがアクティブになってから**（`scenePhase == .active` または WebView の didFinish 後）ATT を1回だけ要求 → 終わってから `MobileAds.shared.start`。アクティブになる前に呼ぶとダイアログが出ず `.notDetermined` が返り、審査で「ATTが見つからない」(2.1)になる
- 欧州を外しているので UMP の GDPR フォームはほぼ出ない。ATT はアプリ自身が出す前提で作る
- `RequestConfiguration`: `maxAdContentRating = .general`、`tagForUnderAgeOfConsent` は付けない（年齢レーティング 4+ に合わせて general）
- リワード（ad unit を1つ）: Web から `rewarded {for}` が来たら表示。**必ず** `onNative({type:'rewarded',ok:true|false,reason?:'noad'})` を返す（返さないと Web 側が20秒待つ）。報酬は `userDidEarnReward` のときだけ ok:true。在庫なし・読み込み失敗は ok:false,reason:'noad'
- インタースティシャル（ad unit を1つ）: 出すのは「つぎへ」を押した瞬間（Web から `breakpoint` が届く）だけ。正解の直後にタイマーで出すのは AdMob の禁止事項（予期しない表示・誤タップ）に当たるのでしない。頻度は Swift の `cleared` に書いてある（最初の10クリアは出さない、5クリアに1回、90秒以上あける＝時刻は保存、リワードから60秒以上、今日の1問・プレミアム・評価を頼んだクリアでは出さない）。そのまま使う
- `pause` は表示が始まるとき（adWillPresentFullScreenContent）に送り、`resume` は閉じたとき（adDidDismiss）と表示に失敗したとき（didFailToPresent）の**両方**で必ず送る。Web 側は resume が来なくても60秒で戻る保険がある
- 送るもの: 表示が始まるとき `{type:'pause'}`、閉じたら `{type:'resume'}`（全画面広告なら `{type:'resume',interstitial:true}`）。BGM停止・二重タップ防止に加え、Web は全画面広告の3回目・10回目のあとだけ正解シートに買い切りの1行ボタンを出す
- `rewarded` への返事は1回の依頼につき1回だけ。返事を忘れても、広告が閉じて5秒で Web 側は元に戻る（保険）
- 事前読み込み: 起動時と表示後に次を読む
- `privacyOptions`: UMP の `privacyOptionsRequirementStatus == .required` のとき `{type:'privacyOptions',on:true}` を送る。設定画面にボタンが出る → `presentPrivacyOptionsForm`
- テスト中はテスト用 ad unit ID。本番IDに替えるのは提出直前
- app-ads.txt を `https://koshinstudio.com/app-ads.txt` に置き、App Store Connect の **マーケティングURL** を `https://koshinstudio.com/...` にする（iOS ではマーケティングURLのドメインしか見られない。サポートURLは見られない。マーケティングURLを `www.` 付きにした場合も app-ads.txt は `koshinstudio.com` 直下に置く）
- **公開後すぐ**、AdMob でアプリを App Store の公開アプリと「リンク」する。リンクしないと AdMob のアプリ審査が始まらず、広告配信が制限されたままになる
- 完了の条件: TestFlight で (1) ヒント0でヒント→動画→+3 (2) エンドレス失敗→続行 (3) 連続記録の救済 (4) 11回目以降のクリアで全画面広告が間隔どおり (5) 機内モードで「いまは動画がない」と出て固まらない

## 3. 課金（StoreKit 2、書いてある。確認と設定だけ）
- App Store Connect で非消耗型を作成: ID `com.koshin.zentei.premium`、表示名（30文字まで）ja「広告なし＋ヒント使い放題」/ en「No Ads + Unlimited Hints」/ zh-Hans「去广告＋无限提示」/ zh-Hant「移除廣告＋無限提示」/ ko「광고 제거 + 힌트 무제한」/ es「Sin anuncios + pistas sin fin」/ pt「Sem anúncios + dicas sem fim」。説明は45文字まで。価格は「日本を基準国にして ¥480」で設定（Tier 方式は廃止済み）。審査用スクショは設定画面の購入ボタン
- 消耗型も作成: ID `com.koshin.zentei.hints10`、表示名 ja「ヒント10個」/ en「10 Hints」/ zh-Hans「提示10个」/ zh-Hant「提示10個」/ ko「힌트 10개」/ es「10 pistas」/ pt「10 dicas」、¥160。Swift は Web から「足した」(`hintsDone`)が返るまで取引を finish しない（落ちても次の起動で渡し直し、Web は同じ取引IDを二重に足さない）
- 確認: Sandbox でヒント10個を買う → すぐアプリを落とす → 起動し直してヒントが10個だけ増えている
- **最初のApp内課金はアプリ本体のバージョンと一緒に審査に出す**（バージョンの画面で「App内課金」に追加してから提出）
- `.storekit` 設定ファイルを作ってシミュレータ/TestFlight Sandbox で 購入・キャンセル・保留・復元・返金（取り消し）を確認
- 完了の条件: 購入で即広告が消えヒント∞、再インストール→復元で戻る、Sandbox で返金すると戻る

## 4. 保存・その他（書いてある。確認だけ）
- 進行は localStorage + UserDefaults の控え（`save` メッセージ）。アプリ削除以外では消えないことを確認（端末の空き容量が少ない状態でも）
- レビュー依頼: Web 側が条件を判定して `review` を送る（20問以上クリア後、章の最後・連続記録3/7/30日・エンドレス自己ベストのいずれかを一発で解いた直後、30日に1回まで）。iOS 16+ は `AppStore.requestReview(in:)`。設定の「このアプリを評価する」は App Store の書き込み画面を開く（`Config.appStoreID` を本物に）
- 共有・振動・外部リンク（SFSafariViewController）
- BGM: Web は `bgm.mp3` を XHR で読んで Web Audio で継ぎ目なくループする。Swift で `allowFileAccessFromFileURLs` を有効にしてある（読めなければ audio タグで鳴るが、ループの継ぎ目で一瞬止まる）。TestFlight で、ループの継ぎ目・正解の音で BGM が下がること・広告の間止まることを耳で確認
- URL を2か所そろえる: `web/app.js` の `CONFIG`（shareUrl = App Store のURL、appStoreUrl、privacyUrl、contactUrl）と Swift の `Config`。直したら build.sh → テスト

## 5. ストア申請
- 配信地域: 全世界から EEA（EU27＋アイスランド・リヒテンシュタイン・ノルウェー）、イギリス、スイス、中国本土を外す。ベトナムはゲームのライセンスが必要なので外すのが無難。韓国は年齢区分の自己申告で可
- 年齢レーティング: 4+（新しい質問票ではギャンブル・暴力など全部「なし」、広告あり）
- ストアの言語: 日本語・英語（米国）・簡体字・繁体字・韓国語・**スペイン語（メキシコ）**・**ポルトガル語（ブラジル）**（スペインとポルトガルは配信しないため）
- アプリのプライバシー: Google の「App Store のデータ開示」ページどおりに答える（端末ID・広告データ・その他の操作・おおまかな位置・クラッシュ・パフォーマンス）。端末ID などは「トラッキングに使用：はい」（条件付きで答える欄は無い）。アプリ本体は何も集めない
- 審査メモに「初回起動時に ATT のダイアログを出す。購入は設定画面から」と書く
- プライバシーポリシーとお問い合わせのページを koshinstudio.com/zentei/ に公開（AdMob・UMP・ATT・購入の記載。日本の電気通信事業法の「外部送信規律」に合わせ、広告SDKへ送る情報・送信先・目的を1節書いておくと安全）
- 説明文で「脳が若返る」「認知症予防」など効能をうたわない（審査とトラブルの元）。「頭の体操」まで
- 手数料: Small Business Program で 15%（日本のストアは2025年12月以降、10%＋Apple決済の手数料5%の合計15%）
- ASO（名前30文字・サブタイトル30文字）:
  - ja: 名前「1+1=4 前提パズル」/ サブ「ルールを作って式を正しくする脳トレ」
  - en: 「1+1=4: Make the Rule」/ 「Logic puzzle: write the rules」
  - zh-Hans: 「1+1=4 规则你来定」/ 「自己定规则，让算式成立」
  - zh-Hant: 「1+1=4 規則你來定」/ 「自己定規則，讓算式成立」
  - ko: 「1+1=4 규칙을 만드는 퍼즐」/ 「규칙을 만들어 식을 맞추는 두뇌 퍼즐」
  - es: 「1+1=4: Tú pones las reglas」/ 「Lógica: tú creas las reglas」
  - pt: 「1+1=4: Você faz as regras」/ 「Lógica: você cria as regras」
  - 名前はアプリ内の題名（app.js の TXT[*].title）とそろえてある。文字数は App Store Connect で最終確認。キーワード欄は各言語で「脳トレ, 計算, パズル, 論理, 頭の体操」相当
- スクショ（6.9インチ必須、各言語）: ① 1+1=4 の式とカードを入れる瞬間「この式を正しくする前提を作れ」② 3つの式に丸が入る瞬間「ひらめいたら、ぜんぶ正しくなる」③ 前提検定の結果（段位）「10問で段位がわかる」④ 前提ノート「解いた前提が、あなたのノートに」⑤ 今日の1問と今週の丸。文字は大きく、画面の上に一言。「脳年齢」「脳が若返る」など効能の言葉は使わない（docs/STRATEGY.md §6）
- 完了の条件: 審査提出

## 6. 公開後
- AdMob でアプリを App Store とリンク（§2）。app-ads.txt が「確認済み」になるのを待つ
- KoshinStudio のブラウザ版のページの <head> に `<meta name="apple-itunes-app" content="app-id=（アプリID）">` を入れる（iPhone の Safari で上にアプリの案内が出る）。web/head.html ではなく、掲載ページ側に入れる
- 広告の内容レーティング `.general` は単価が少し下がることがある。4+ のままなら変えない
- 継続率が低ければ「今日の1問」のお知らせ通知（ローカル通知、許可は数問解いたあとに頼む）を検討
- 最初の2週間: クラッシュ（Xcode Organizer）、AdMob の表示率・eCPM、購入率、どの章で離脱するか（端末内の数字しかないので、必要なら Firebase Analytics を入れるかオーナーと相談。入れるならプライバシー表示も更新）
- ステージを増やすときは 301〜 を追加する形で。既存の1〜300は変えない

## 7. この環境（Web 版の開発環境）で確かめられなかったこと
- iOS でのビルド・実機の見た目（ノッチ・Dynamic Island・ホームバーまわりの余白、文字を最大にしたとき）
- ドラッグの手触り、振動の強さ、音の大きさのバランス
- AdMob・UMP・ATT・StoreKit の実動作と、審査での扱い
- 本物の人による試遊（難しさの曲線・離脱点・課金するか）
- 中国語・韓国語・スペイン語・ポルトガル語の自然さ（AI 同士でレビュー済み。可能ならネイティブに1回見てもらう）
- BGM の曲そのもの

## 8. BGM（オーナーが選ぶ）
- 条件（オーナー指定）: 穏やかにパズルできる曲。高すぎる音とスタッカートは避ける。ループしても継ぎ目が目立たないもの
- フリー素材は利用規約を必ず確認（アプリ組み込み可か、クレジット表記の要否、音源を取り出せる形での配布の可否）。Web 版には入れない
- `bgm.mp3` を index.html と同じ場所に置くだけで鳴る。無ければ設定のBGM欄は出ない
- クレジットが要る曲なら、設定の「ライセンス」に追記する（app.js の licenseText）

## 9. フォント
数字は Yusei Magic（OFL 1.1）の数字部分を埋め込み済み。設定 → ライセンスで表記済み

## 10. 既知の制限（直していない。オーナーの判断待ち）
- 端末の時計を戻すと過去の「今日の1問」を解ける（サーバーが無いため、Web 側だけでは防げない）
- 320x568 の画面（SE 第1世代・拡大表示）ではカードの高さが 40px（推奨の 44pt より少し小さい。上げると全ステージが1画面に入らない）
- 改行位置は Chrome で検査している。実機の Safari で一度確認すること

## 11. 1.1 を出すまで（2026-12）
1. AdMob（オーナーがログイン）: アプリ「1+1=4」に **バナー** と **アプリ起動** の広告ユニットを作る → ID を `project.yml` の Release の `ADMOB_BANNER_UNIT_ID` / `ADMOB_APPOPEN_UNIT_ID` に入れる（空なら出ないだけで、壊れない）。公開アプリと App Store のリンクも済ませる
2. ASC: サブスクリプショングループ「前提パス」と、`com.koshin.zentei.pass.monthly`（¥300）・`.pass.yearly`（¥1,800・7日間無料。グループ内の順位は同じ段）、非消耗型 `com.koshin.zentei.pass.lifetime`（¥2,400）と `com.koshin.zentei.ex1`（EX 50問 ¥320）を7言語で作る。配信地域はアプリと同じ
3. ASC: バージョン 1.1 を作り、`docs/store_text.json` の名前・サブタイトル・キーワード・説明・新機能を入れる。審査メモに「ATT は3問解いたあと（または最初に動画を選んだとき）に出る」「プランはホームの『プラン』から」と書く
4. サイト: koshin-studio のブランチ `zentei-seo` を main に入れて公開（オーナーの OK のあと）。公開したらマーケティング URL を `https://koshinstudio.com/works/zentei/` に
5. Actions でビルド → TestFlight の実機で: バナーの位置（ホームの下のボタンと重ならない）・3問後の ATT・プランの購入/復元/管理（Sandbox）・今月の30問・毎週10問・成績・過去の1問・戻ってきたときの広告・買い切りの人が動画を選べること
6. 新しい課金4つは、1.1 のバージョンと一緒に審査へ出す
- `core.js` の `monthly()`（種 `month-v1-`）は公開後に変えない（指紋で検査している）

### 11.1 提出の記録（2026-12-01 22:03）
- 1.1（ビルド 10）と課金4つ（pass.yearly・pass.monthly・pass.lifetime・ex1）＋グループを審査へ提出。承認後は自動公開。10言語（en-GB・en-AU・en-CA を追加）
- 道具: `tools/asc_create_11_products.mjs`・`tools/asc_version_11.mjs`（text / media / check）。サブスクの値段は、配信しない中国本土の分も入れないと「価格を入力する必要があります」で追加できない。「新機能」の文に ★ は使えない
- バナーと起動時の広告は、ID が無いので 1.1 では出ない。AdMob で作って project.yml に入れ、次のビルドで出す
