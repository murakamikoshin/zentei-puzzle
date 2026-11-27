# レビュー用の前提（レビュー役が最初に読む）

## ゲーム
「1+1=4 前提パズル」。おかしな式（1+1=4 など）が全部正しくなる「前提」を作るパズル。
前提 = 条件カード（青）→ 効果カード（朱）。例「同じ数字どうしは、足すと4になる」。
計算のきまり: 左から2つずつ計算する。先頭の2つ（「同じ数字3つ」カードは3つ）が条件に当てはまれば効果、当てはまらなければ普通に足す。途中の答えにも前提を使う。前提が2個なら上が優先。

問題の型:
- fill: 条件カードと効果カードを枠に入れる（主役。1章から）
- calc: 前提が与えられ、答えを4択（4章から）
- pick: 完成した前提を4択（8章から）

モード: ステージ300問（10章×30。1〜3問目と121・122問目は固定の導入、他は乱数で生成）/ 今日の1問（日付から生成、ステージ3クリアで解放）/ エンドレス（1章クリアで解放、1ミスで終了、続行1回）。
星: 最初にクリアしたときのミス回数で確定（0ミス★3、1ミス★2、それ以上★1）。ヒントでは減らない。

## ファイル（/home/claude/zentei-app）
- web/core.js 計算エンジンと問題生成 / web/app.js 画面・操作・保存・音・ネイティブ橋渡し / web/head.html 見た目(CSS)
- web/stages.js 300ステージを固定したデータ（tools/freeze.js が生成。出荷後は中身を変えない）
- web/index.html は head.html + stages.js + core.js + app.js を連結したもの。作り直し: `./tools/build.sh`（/tmp にコピーしたなら、そのコピーの中で）
- ブラウザ検査では URL に `#all` を付けるとブラウザ版の制限（61問目以降・ヒント補充なし等）が外れる。付けなければブラウザ版としての挙動
- アプリ版の模擬: ページ読み込み前に `window.webkit={messageHandlers:{native:{postMessage:m=>...}}}` を入れ、返事は window.onNative({...}) で送る
- web/test.js 問題の検算（`node web/test.js`） / tests/e2e.py ブラウザ操作の自動検査（`python3 tests/e2e.py`）
- ios/ZenteiPuzzle/ZenteiPuzzleApp.swift WKWebViewで index.html を表示する外枠（未ビルド） / ios/ZenteiPuzzle/PrivacyInfo.xcprivacy
- README.md / HANDOFF.md（Claude Code への引き継ぎ）
- ブラウザ検査: Python playwright、Chrome は /usr/bin/google-chrome、launch(executable_path=..., args=['--no-sandbox'])、file:///home/claude/zentei-app/web/index.html を wait_until='domcontentloaded'。ページ内のグローバル: start('stage',n); render() / V.view='home'|'set'|'cal'|'list'|'chap' / P（保存データ）/ V.cur（今の問題）/ stage(n), daily('YYYY-MM-DD'), endless(k), calc(nums, rules)。
- Node から require('/home/claude/zentei-app/web/core.js') で stage/daily/endless/calc/WORDS/CH を呼べる。

**web/ ios/ tests/ tools/ README.md HANDOFF.md は変更しない。** 試したいときは /tmp にコピーして試す。

## オーナー（Koshin）が決めたこと（蒸し返さない。害がある場合だけ指摘してよい）
- カードを条件・効果の枠に入れる形式が主役。1枚を両方に置ける「両用カード」はやめた
- 1画面完結、スクロールなし、画面はごちゃごちゃさせない
- 花丸などの「AIっぽい」飾りは入れない。わざとらしい演出は嫌い
- 方眼ノート＋赤ペン採点の見た目の方向性。ダークモードは黒板風
- レビュー依頼（App Storeの評価）は入れる。
- 収益最大化が目的。脳トレを始める世代を入口に、中盤から歯ごたえ
- 配信: App Store、EEA・イギリス・スイスと中国本土を除く全世界。7言語（日・英・簡体・繁体・韓・西・葡）
- BGM: 合成BGMはやめた。オーナーがフリー素材の曲を選び bgm.mp3 として置く。条件は「穏やか。高すぎる音やスタッカートは避ける」。Web版はBGMなし、アプリ版だけBGMあり
- 収益の作り: 買い切り1本「広告なし＋ヒント使い放題」。任意視聴の動画広告は3か所（ヒント補充、エンドレス続行1回、きのうの連続記録の救済）。全画面広告は最初の10問は出さず5問に1回、今日の1問では出さない。ライフ制・待ち時間なし。バナーは今は無し
- 次の工程: Claude Code に引き継いで、iOSの外枠に AdMob・StoreKit 2・ATT 等を実装しビルドする。オーナーのMacは2017年製・Xcode 15.2で、提出に必要な Xcode 26 は手元で使えない（クラウドビルド。GitHub Actionsの無料枠は使い切り）

## ここで確認できないこと（指摘してよいが「この環境では解決不可」と明記）
iOSのビルド・実機確認、AdMob/StoreKit の実動作、本物の人による試遊、ネイティブの翻訳確認、BGMの曲そのもの

## 報告の形式（日本語）
- 懸念ごとに: 重大度（blocker=出せない/致命的、major=収益や継続率や評価を大きく落とす、minor=直したほうがよい、nit=好み）/ 内容 / 根拠（実際に操作・計測した事実か、コードを読んだだけか、推測か） / 再現手順 / 具体的な直し方 / この環境で直せるか
- 本当に懸念がなければ「懸念なし」と書いてよい。数を水増ししない。好みは nit に落とす
- 確かめたことと推測を分けて書く
