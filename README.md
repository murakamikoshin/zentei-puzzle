# 1+1=4 前提パズル

## 構成
- `web/index.html` … ゲーム本体。これ1枚で動く。通信は一切しない（数字のフォントも中に埋め込み済み）
- `web/core.js` … 計算エンジンと問題生成 / `web/app.js` … 画面と操作 / `web/head.html` … 見た目
- `web/stages.js` … 300ステージを固定したデータ（`node tools/freeze.js` で作る。手で直さない）
- `web/test.js` … 問題の検算（`node web/test.js`）。ステージと日替わりの指紋（`tests/fingerprint.json`）も照合する
- `tools/build.sh` … index.html を組み立てる
- `tests/e2e.py` … ブラウザで実際に操作する検査（`python3 tests/e2e.py`、playwright と Chrome が必要）
- `ios/ZenteiPuzzle/ZenteiPuzzleApp.swift` … index.html を表示するiOSの外枠

## index.html の作り直し
    ./tools/build.sh

core.js / app.js / head.html / stages.js を直したら必ず上を実行し、`node web/test.js` と `python3 tests/e2e.py` を通す（どちらも失敗すると終了コード1）。
e2e はURLに `#all` を付けてブラウザ版の制限を外して検査している。

## 変えてはいけないもの
- 乱数の種 `chapter-v2-` と `daily-v2-`。変えるとステージの中身が入れ替わり、星の記録とずれる
- 保存キー `zentei-v2`
- `web/stages.js`（出荷後のステージの中身）。生成ロジックを変えても、`tools/freeze.js` を流し直さない限りステージは変わらない
- 指紋が合わないと `node web/test.js` が落ちる。意図して変えたときだけ `node web/test.js --update`

## iOSアプリにする手順
- Xcode プロジェクトは `project.yml`（XcodeGen）が正。`.xcodeproj` は手で直さない。作り直し: `~/.local/xcodegen-dl/xcodegen/bin/xcodegen generate`
- `.xcodeproj` はコミットしない。提出用のビルドは GitHub Actions（`.github/workflows/testflight.yml`、Xcode 26）で作って TestFlight に送る。公開リポジトリなので無料。実行: `gh workflow run testflight.yml`（ほかのアプリのビルドと同時に走らせない）
- 同梱されるもの: `ios/ZenteiPuzzle/` の中身（Swift・PrivacyInfo・アイコン・InfoPlist の7言語の翻訳）と `web/index.html`。BGM は `ios/ZenteiPuzzle/bgm.mp3` に置けば入る（Web 版には入らない）
- iPhone のみ・縦固定・最低 iOS 15。Bundle ID `com.koshin.zentei`
- アイコンは `tools/icon.html` から `node tools/make_icon.mjs` で作る
- 手元（Xcode 15.2）の確認: `xcodebuild -project ZenteiPuzzle.xcodeproj -scheme ZenteiPuzzle -sdk iphoneos CODE_SIGNING_ALLOWED=NO build`。提出用は GitHub Actions（Xcode 26）
- 実機で確かめること: 進行がアプリ再起動後も残るか / ノッチまわりの余白 / ドラッグの感触 / 音と振動

## まだ入っていないもの
- AdMob / UMP（同意）/ ATT … `ios/ZenteiPuzzle/Ads.swift` に実装済み。広告 ID はまだ Google のテスト用（`project.yml` の `TODO(AdMob)`。提出直前に本番 ID へ）。TestFlight での動作確認はまだ
- StoreKit 2 の購入・復元、レビュー依頼、保存データの控え、外部リンク … 書いてあるが未ビルド
- `web/app.js` の CONFIG（shareUrl / appStoreUrl / privacyUrl / contactUrl）と Swift の Config は空・仮。公開URLが決まったら両方そろえる
- 詳しい手順は `HANDOFF.md`

## 音
- 効果音は音声ファイルを使わず、その場で合成している（正解・まちがい・カードを置く／外す・ヒント・つぎへ）。
- BGM はアプリ版だけ。曲は OpenTracks（旧 DOVA-SYNDROME）の「ひなげし」（ゆうきわたる）。ゲーム・アプリへの組み込み可、クレジット不要、作曲者の条件は「サイト準拠」（2026-11-28 に規約と曲のページで確認）。条件は「ユーザーが普通の操作で音声ファイルを取り出せないこと」
- 公開リポジトリで音源を配布しないよう、`ios/bgm.mp3.enc`（AES で暗号化）だけをコミットしている。鍵はオーナーの Mac の `~/.local/zentei_bgm_key` と、GitHub の Secrets `BGM_KEY`。ビルド（Actions）のときに `ios/ZenteiPuzzle/bgm.mp3` に戻す。手元で戻す: `openssl enc -d -aes-256-cbc -pbkdf2 -in ios/bgm.mp3.enc -out ios/ZenteiPuzzle/bgm.mp3 -pass file:$HOME/.local/zentei_bgm_key`
- Web 版には入れない（mp3 の URL を誰でも開けてしまうため）
- 鳴らし方: Web Audio で継ぎ目なくループ（MP3 の頭と終わりの無音は飛ばす）、2秒かけて入る、正解の音の間は下げる、裏に回ったら・広告中は止める。音量は効果音より小さめ（BGM_VOL）
- iPhone の消音スイッチがオンだと、BGM も効果音も鳴らない（ほかのアプリの音楽と混ざる設定のため）

## フォント
数字の表示に Yusei Magic（SIL Open Font License 1.1、© The Yusei Magic Project Authors）の数字部分だけを埋め込んでいる。
アプリ内かストアの説明に、このライセンス表記を入れること。
