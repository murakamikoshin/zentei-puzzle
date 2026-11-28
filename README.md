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
- 効果音は音声ファイルを使わず、その場で合成している。
- BGMは `bgm.mp3` を `index.html` と同じ場所に置くと、ループで流れる（iOSではプロジェクト直下に「ファイルとして」追加）。無ければBGMなしで動き、設定のBGM欄も出ない。
- 音は最初のタップ（指を離した瞬間）から鳴る。アプリが裏に回ると止まる。
- 曲の条件（オーナー指定）: 穏やかにパズルできる曲。高すぎる音とスタッカートは避ける。ループしても継ぎ目が目立たないもの。
- フリー素材を使うときは、その曲の利用条件（アプリへの組み込み、クレジット表記、音源を取り出せる形での配布の可否）を必ず確認する。Web版は mp3 のURLが誰でも開けるので、条件が厳しい曲はアプリ版だけに入れる。

## フォント
数字の表示に Yusei Magic（SIL Open Font License 1.1、© The Yusei Magic Project Authors）の数字部分だけを埋め込んでいる。
アプリ内かストアの説明に、このライセンス表記を入れること。
