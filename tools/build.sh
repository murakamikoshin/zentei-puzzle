#!/bin/sh
# web/index.html を作り直す: 見た目 + 固めた300問 + 計算と生成 + 画面
set -e
cd "$(dirname "$0")/../web"
{ cat head.html; sed '/^if (typeof module/d' stages.js; sed '/^if (typeof module/d' ex.js; sed '/^if (typeof module/d' core.js; cat app.js; printf '</script>\n</body>\n</html>\n'; } > index.html.tmp
# 文法の誤りがあれば止める(ブラウザで真っ白になるのを防ぐ)
T=$(mktemp); { sed '/^if (typeof module/d' stages.js; sed '/^if (typeof module/d' ex.js; sed '/^if (typeof module/d' core.js; sed '/^if (typeof module/d' app.js; } > "$T.js"
node --check "$T.js" || { echo "JSの文法エラー(index.html は前のまま)"; rm -f "$T" "$T.js" index.html.tmp; exit 1; }
rm -f "$T" "$T.js"
mv index.html.tmp index.html
echo "built web/index.html"
