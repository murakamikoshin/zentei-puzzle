// App Store 用スクリーンショット(1290x2796・透明なし)を、7言語 × 5枚作る。
//   使い方: node tools/make_captioned_screenshots.mjs            (全部)
//           node tools/make_captioned_screenshots.mjs ja en      (言語をしぼる)
//   出力:   docs/store_screenshots/<言語>/01.png 〜 05.png
// 中の画面は web/index.html(アプリが表示しているのと同じファイル)を iPhone 15 Pro Max の大きさで開いて撮る。
// ゲームのコードには手を入れず、保存データ(zentei-v2)と操作だけで状態を作る。見出しは tools/store_screenshot.html で重ねる。
import { chromium } from '/Users/murakami/.local/playwright/node_modules/playwright/index.mjs';
import { fileURLToPath } from 'url'; import path from 'path'; import fs from 'fs'; import os from 'os';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..');
const GAME = 'file://' + path.join(root, 'web/index.html'), TEMPLATE = 'file://' + path.join(here, 'store_screenshot.html');
const OUT = path.join(root, 'docs/store_screenshots'), RAW = fs.mkdtempSync(path.join(os.tmpdir(), 'zentei-shots-'));

// 見出し(1行目=白、2行目=黄)。アプリ内の言い方(web/app.js の TXT)にそろえる。効能の言葉(脳年齢・若返る など)は使わない
const CAPTIONS = {
  ja: [['1+1=4？', '正しくなる前提を作れ'], ['ひらめいた瞬間、', 'ぜんぶ正しくなる'], ['10問でわかる', 'あなたの段位'], ['解いた前提が', 'あなたのノートに'], ['1日1問、', '毎日の頭の体操']],
  en: [['1+1=4?', 'Make it true.'], ['Find the rule.', 'It all adds up.'], ['10 puzzles.', "What's your grade?"], ['Every rule you find', 'fills your notebook'], ['One puzzle a day.', 'Keep your streak.']],
  'zh-Hans': [['1+1=4？', '定个规则，让它成立'], ['灵光一闪，', '算式全部成立'], ['挑战10题，', '测出你的段位'], ['解开的规则', '都记进你的笔记'], ['每天一题，', '天天动动脑']],
  'zh-Hant': [['1+1=4？', '定個規則，讓它成立'], ['靈光一閃，', '算式全部成立'], ['挑戰10題，', '測出你的段位'], ['解開的規則', '都記進你的筆記'], ['每天一題，', '天天動動腦']],
  ko: [['1+1=4?', '성립하는 규칙을 만드세요'], ['번뜩이는 순간,', '모든 식이 성립해요'], ['10문제 도전,', '내 실력은 몇 단?'], ['풀어낸 규칙이', '내 노트에 차곡차곡'], ['하루 한 문제,', '매일 두뇌 운동']],
  es: [['¿1+1=4?', 'Tú pones la regla'], ['Das con la regla', 'y todo cuadra'], ['10 retos.', '¿Qué nota sacas?'], ['Cada regla resuelta', 'va a tu cuaderno'], ['Un reto al día.', 'Mantén tu racha.']],
  pt: [['1+1=4?', 'Você faz a regra'], ['Achou a regra,', 'as contas batem'], ['10 desafios.', 'Qual é a sua nota?'], ['Cada regra resolvida', 'entra no seu caderno'], ['Um desafio por dia.', 'Mantenha a sequência.']],
};
const LOCALE = { ja: 'ja-JP', en: 'en-US', 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW', ko: 'ko-KR', es: 'es-MX', pt: 'pt-BR' };
const langs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(CAPTIONS);
for (const l of langs) if (!CAPTIONS[l]) { console.error('知らない言語: ' + l); process.exit(1); }

// ---- 保存データ(ゲームが実際に作れる値だけ) ----
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const stars = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, (i * 7) % 10 < 7 ? 3 : i % 3 ? 2 : 1]));
const dailyRun = days => Object.fromEntries(Array.from({ length: days }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return [ymd(d), i % 4 === 2 ? 2 : 1]; }));
const SAVES = lang => ({
  fresh: { lang, hints: 5 },                                                        // ① はじめての人が見るステージ1
  ch2: { lang, hints: 5, stars: stars(45), daily: dailyRun(5), best: 9 },           // ② ステージ46を初めて解くところ
  mid: { lang, hints: 5, stars: stars(75), daily: dailyRun(12), best: 14 },         // ③ 検定を初めて受ける(2章クリア済み)
  after: { lang, hints: 5, stars: stars(75), daily: dailyRun(12), best: 14, rankBest: 3, rankSec: 191 },   // ④⑤ 検定のあと
});
// iPhone 15 Pro Max のノッチとホームバーぶんの余白(env(safe-area-inset-*) は Chrome では 0 なので、同じ値を外から入れる)
const SAFE = 'main{padding-top:calc(6px + 59px)!important;padding-bottom:calc(12px + 34px)!important}.home{padding-top:calc(28px + 59px)!important}';

const browser = await chromium.launch({ channel: 'chrome' });
async function open(lang, save) {
  const ctx = await browser.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: LOCALE[lang], colorScheme: 'light' });
  await ctx.addInitScript(s => { window.webkit = { messageHandlers: { native: { postMessage: () => {} } } }; localStorage.setItem('zentei-v2', JSON.stringify(s)); }, save);
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(GAME); await pg.addStyleTag({ content: SAFE }); await pg.evaluate(() => document.fonts.ready);
  const got = await pg.evaluate(() => P.lang); if (got !== lang) throw new Error(`言語が ${lang} にならない: ${got}`);
  pg.errs = errs; return pg;
}
const ANSWER = `(()=>{const p=V.cur.p;V.readyAt=0;sheetAt=0;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v="'+p.ans+'"]').click()})()`;

const SHOTS = [
  // ① ステージ1(1+1=4)。条件カードは入れてあり、効果カードを枠へ運んでいる途中
  async (lang, S, file) => {
    const pg = await open(lang, S.fresh);
    await pg.evaluate(() => { start('stage', 1); V.cur.sel.c = V.cur.p.ans[0]; render(); }); await pg.waitForTimeout(700);
    const card = await pg.locator('.word.e:not([disabled])').first().boundingBox(), slot = await pg.locator('.slot.e').boundingBox();
    const x0 = card.x + card.width / 2, y0 = card.y + card.height / 2, x1 = slot.x + slot.width * 0.62, y1 = slot.y + slot.height * 0.72;
    await pg.mouse.move(x0, y0); await pg.mouse.down(); await pg.mouse.move(x0, y0 - 30, { steps: 3 }); await pg.mouse.move(x1, y1, { steps: 8 }); await pg.waitForTimeout(300);
    if (!(await pg.evaluate(() => !!document.querySelector('.ghost-card') && !!document.querySelector('.slot.e.over')))) throw new Error('① カードを運んでいる状態にならない');
    await pg.screenshot({ path: file }); await pg.mouse.up(); return pg;
  },
  // ② ステージ46(3つの式。1+1=4 を含む)を正解して、丸が入ったところ
  async (lang, S, file) => {
    const pg = await open(lang, S.ch2);
    await pg.evaluate(() => { start('stage', 46); render(); }); await pg.waitForTimeout(700);
    await pg.evaluate(ANSWER); await pg.waitForTimeout(1800);
    if (!(await pg.evaluate(() => V.sheet === 'win' && document.querySelectorAll('.eq.ok').length === 3))) throw new Error('② 正解の画面にならない');
    await pg.screenshot({ path: file }); return pg;
  },
  // ③ 前提検定: ホームから入り、10問を実際に解く。時計だけ進めて 3:11 にする(段位はゲームが計算する)
  async (lang, S, file) => {
    const pg = await open(lang, S.mid);
    await pg.evaluate(() => { V.view = 'home'; render(); }); await pg.waitForTimeout(600);
    await pg.evaluate(() => document.querySelector('[data-a=rank]').click()); await pg.waitForTimeout(700);
    await pg.evaluate(() => { sheetAt = 0; document.querySelector('[data-a=rankgo][data-v=ten]').click(); }); await pg.waitForTimeout(700);
    for (let i = 0; i < 10; i++) {
      if (i === 9) await pg.evaluate(() => { RK.acc += 191.2 - rkNow(); });
      await pg.evaluate(ANSWER); await pg.waitForTimeout(i < 9 ? 800 : 1500);
    }
    const r = await pg.evaluate(() => V.sheet === 'rankres' && V.cur.pen === 0 ? V.cur.result : null);
    if (!r || r.sec !== 191 || r.g !== 3) throw new Error('③ 検定の結果が想定と違う: ' + JSON.stringify(r));
    await pg.screenshot({ path: file }); return pg;
  },
  // ④ 前提ノート(1ページ目)
  async (lang, S, file) => {
    const pg = await open(lang, S.after);
    await pg.evaluate(() => { V.view = 'notes'; V.npage = 0; render(); }); await pg.waitForTimeout(600);
    await pg.screenshot({ path: file }); return pg;
  },
  // ⑤ ホーム: 今日の1問(解いた日)・今週の丸・連続日数
  async (lang, S, file) => {
    const pg = await open(lang, S.after);
    await pg.evaluate(() => { V.view = 'home'; render(); }); await pg.waitForTimeout(600);
    await pg.screenshot({ path: file }); return pg;
  },
];

const font = (fs.readFileSync(path.join(root, 'web/head.html'), 'utf8').match(/@font-face\{font-family:"Yusei Digits"[^}]*\}/) || [''])[0];   // 数字の書体はゲームと同じものを使う
const compCtx = await browser.newContext({ viewport: { width: 1290, height: 2796 }, deviceScaleFactor: 1 });
const comp = await compCtx.newPage(); await comp.goto(TEMPLATE); await comp.addStyleTag({ content: font });
for (const lang of langs) {
  const S = SAVES(lang); fs.mkdirSync(path.join(OUT, lang), { recursive: true });
  for (let i = 0; i < SHOTS.length; i++) {
    const raw = path.join(RAW, `${lang}-${i + 1}.png`), out = path.join(OUT, lang, `0${i + 1}.png`);
    const pg = await SHOTS[i](lang, S, raw);
    if (pg.errs.length) throw new Error(`${lang} ${i + 1}: JSエラー ${pg.errs.join(' / ')}`);
    await pg.context().close();
    const [l1, l2] = CAPTIONS[lang][i];
    const size = await comp.evaluate(o => window.setup(o), { lang, l1, l2, eq: i === 0, img: 'data:image/png;base64,' + fs.readFileSync(raw).toString('base64') });
    await comp.waitForTimeout(150);
    await comp.screenshot({ path: out, omitBackground: false });
    console.log(`${lang}/0${i + 1}.png  見出し ${size}px  「${l1} / ${l2}」`);
  }
}
fs.rmSync(RAW, { recursive: true, force: true });
await browser.close(); process.exit(0);
