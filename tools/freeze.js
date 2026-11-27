// 300問を生成して web/stages.js に固める。生成ロジックを変えても、公開済みのステージの中身は変わらない。
// 使い方: node tools/freeze.js   (ステージを作り直したいときだけ。公開後は実行しない)
const fs = require('fs'), path = require('path');
global.__NO_FROZEN = true;
const core = require('../web/core.js');
const data = []; for (let n = 1; n <= 300; n++) data.push(core.stage(n));
fs.writeFileSync(path.join(__dirname, '../web/stages.js'), '// 自動生成(tools/freeze.js)。手で編集しない\nconst STAGE_DATA = ' + JSON.stringify(data) + ';\nif (typeof module !== \'undefined\') module.exports = STAGE_DATA;\n');
console.log('wrote', data.length, 'stages');
