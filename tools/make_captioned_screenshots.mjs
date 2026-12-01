// App Store 用スクリーンショット(1290x2796・透明なし)を、7言語 × 8枚作る(1.1 で作り直し)。
//   使い方: node tools/make_captioned_screenshots.mjs            (全部)
//           node tools/make_captioned_screenshots.mjs ja en      (言語をしぼる)
//   出力:   docs/store_screenshots/<言語>/01.png 〜 08.jpg
// 中の画面は web/index.html(アプリが表示しているのと同じファイル)を iPhone 15 Pro Max の大きさで開いて撮る。
// 飛び出している部品も、その画面の切り抜き。見出しと背景は tools/store_screenshot.html。
import { chromium } from '/Users/murakami/.local/playwright/node_modules/playwright/index.mjs';
import { fileURLToPath } from 'url'; import path from 'path'; import fs from 'fs'; import os from 'os';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..');
const GAME = 'file://' + path.join(root, 'web/index.html'), TEMPLATE = 'file://' + path.join(here, 'store_screenshot.html');
const OUT = path.join(root, 'docs/store_screenshots'), RAW = fs.mkdtempSync(path.join(os.tmpdir(), 'zentei-shots-'));

// 見出し(1行目=白、2行目=黄)。効能の言葉(若返る・予防など)は使わない。「脳年齢」もストアには書かない(docs/STRATEGY.md §6)
const CAPTIONS = {
  ja: [['1+1=4？', '正しくなる前提を作れ'], ['ひらめいた瞬間、', 'ぜんぶ正しくなる'], ['●▲■ の正体は？', '新登場 EX 謎解き'], ['10問でわかる', 'あなたの段位'], ['得意も苦手も', 'グラフで見える'], ['毎月とどく', '新しい30問'], ['解いた前提が', 'あなたのノートに'], ['1日1問、', '毎日の頭の体操']],
  en: [['1+1=4?', 'Make it true.'], ['Find the rule.', 'It all adds up.'], ['What are ● ▲ ■ ?', 'New: EX puzzles'], ['10 puzzles.', "What's your grade?"], ['See your strengths', 'in one chart'], ['30 new puzzles', 'every month'], ['Every rule you find', 'fills your notebook'], ['One puzzle a day.', 'Keep your streak.']],
  'zh-Hans': [['1+1=4？', '定个规则，让它成立'], ['灵光一闪，', '算式全部成立'], ['●▲■ 是什么数？', '全新 EX 解谜'], ['挑战10题，', '测出你的段位'], ['擅长与薄弱', '一图看懂'], ['每月更新', '全新30题'], ['解开的规则', '都记进你的笔记'], ['每天一题，', '天天动动脑']],
  'zh-Hant': [['1+1=4？', '定個規則，讓它成立'], ['靈光一閃，', '算式全部成立'], ['●▲■ 是什麼數？', '全新 EX 解謎'], ['挑戰10題，', '測出你的段位'], ['擅長與弱點', '一圖看懂'], ['每月更新', '全新30題'], ['解開的規則', '都記進你的筆記'], ['每天一題，', '天天動動腦']],
  ko: [['1+1=4?', '성립하는 규칙을 만드세요'], ['번뜩이는 순간,', '모든 식이 성립해요'], ['●▲■의 정체는?', '새로운 EX 수수께끼'], ['10문제 도전,', '내 실력은 몇 단?'], ['강점도 약점도', '그래프로 한눈에'], ['매달 도착하는', '새로운 30문제'], ['풀어낸 규칙이', '내 노트에 차곡차곡'], ['하루 한 문제,', '매일 두뇌 운동']],
  es: [['¿1+1=4?', 'Tú pones la regla'], ['Das con la regla', 'y todo cuadra'], ['¿Qué son ● ▲ ■ ?', 'Nuevo: retos EX'], ['10 retos.', '¿Qué nota sacas?'], ['Tus puntos fuertes', 'en un gráfico'], ['30 retos nuevos', 'cada mes'], ['Cada regla resuelta', 'va a tu cuaderno'], ['Un reto al día.', 'Mantén tu racha.']],
  pt: [['1+1=4?', 'Você faz a regra'], ['Achou a regra,', 'as contas batem'], ['O que são ● ▲ ■ ?', 'Novo: enigmas EX'], ['10 desafios.', 'Qual é a sua nota?'], ['Seus pontos fortes', 'num gráfico'], ['30 desafios novos', 'todo mês'], ['Cada regra resolvida', 'entra no seu caderno'], ['Um desafio por dia.', 'Mantenha a sequência.']],
};
// 有料の機能が写る枚には、そのことを書く(審査 2.3.2)
const FOOT = { ja: '※ くわしい成績は「前提パス」の機能です', en: '* Detailed stats are part of Rule Pass (in-app purchase)', 'zh-Hans': '※ 详细成绩需要购买「规则通行证」', 'zh-Hant': '※ 詳細成績需要購買「規則通行證」', ko: '※ 자세한 성적은 규칙 패스(유료) 기능입니다', es: '* Las estadísticas son del Pase de reglas (compra)', pt: '* As estatísticas são do Passe de regras (compra)' };
const FOOT6 = { ja: '※ 毎月の最初の3問は無料。つづきは動画で開けます', en: '* First 3 each month are free; open more with videos', 'zh-Hans': '※ 每月前3题免费，之后看视频解锁', 'zh-Hant': '※ 每月前3題免費，之後看影片解鎖', ko: '※ 매달 처음 3문제 무료, 이후는 동영상으로 열기', es: '* Los 3 primeros de cada mes son gratis; abre más con videos', pt: '* Os 3 primeiros de cada mês são grátis; abra mais com vídeos' };
const FOOT3 = { ja: '※ 最初の5問は無料。つづきは動画か購入で開けます', en: '* First 5 are free; open more with videos or a purchase', 'zh-Hans': '※ 前5题免费，之后看视频或购买解锁', 'zh-Hant': '※ 前5題免費，之後看影片或購買解鎖', ko: '※ 처음 5문제 무료, 이후는 동영상이나 구매로 열기', es: '* Los 5 primeros son gratis; abre más con videos o compra', pt: '* Os 5 primeiros são grátis; abra mais com vídeos ou compra' };
const LOCALE = { ja: 'ja-JP', en: 'en-US', 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW', ko: 'ko-KR', es: 'es-MX', pt: 'pt-BR' };
const langs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(CAPTIONS);
for (const l of langs) if (!CAPTIONS[l]) { console.error('知らない言語: ' + l); process.exit(1); }

const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const ago = k => { const d = new Date(); d.setDate(d.getDate() - k); return ymd(d); };
const stars = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, (i * 7) % 10 < 7 ? 3 : i % 3 ? 2 : 1]));
const dailyRun = days => Object.fromEntries(Array.from({ length: days }, (_, i) => [ago(i), i % 4 === 2 ? 2 : 1]));
const ym = ymd(new Date()).slice(0, 7), pym = (() => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1); return ymd(d).slice(0, 7); })();
const SAVES = lang => {
  const st = { m: { [pym]: [64, 41], [ym]: [52, 40] }, c: { same: [20, 17], any: [14, 13], even: [16, 13], odd: [15, 11], big: [12, 8], near: [9, 4], dbl: [8, 3], sum10: [10, 4] }, r: Array.from({ length: 60 }, (_, i) => [i < 30 ? 46 - (i % 9) : 24 - (i % 7), ((i * 7) % 10 < (i < 30 ? 5 : 8) ? 1 : 0) + (i % 6 ? 2 : 0) + (i % 2 ? 4 : 0)]), d: Array.from({ length: 12 }, (_, i) => ago(11 - i)) };
  const base = { lang, hints: 5, stars: stars(75), daily: dailyRun(12), best: 14, rankBest: 3, rankSec: 191, st };
  return { fresh: { lang, hints: 3 }, ch2: { lang, hints: 5, stars: stars(45), daily: dailyRun(5), best: 9 }, mid: { lang, hints: 5, stars: stars(75), daily: dailyRun(12), best: 14 }, after: base,
    pack: Object.assign({}, base, { pku: { [ym]: 12 }, pk: Object.fromEntries(Array.from({ length: 11 }, (_, i) => [ym + '-' + (i + 1), i % 4 === 2 ? 2 : 3])) }) };
};
const SAFE = 'main{padding-top:calc(6px + 59px)!important;padding-bottom:calc(12px + 34px)!important}.home{padding-top:calc(28px + 59px)!important}';

const browser = await chromium.launch({ channel: 'chrome' });
async function open(lang, save) {
  const ctx = await browser.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: LOCALE[lang], colorScheme: 'dark' });
  await ctx.addInitScript(s => { window.webkit = { messageHandlers: { native: { postMessage: () => {} } } }; localStorage.setItem('zentei-v2', JSON.stringify(s)); }, save);
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(GAME); await pg.addStyleTag({ content: SAFE }); await pg.evaluate(() => document.fonts.ready);
  const got = await pg.evaluate(() => P.lang); if (got !== lang) throw new Error(`言語が ${lang} にならない: ${got}`);
  pg.errs = errs; return pg;
}
const ANSWER = `(()=>{const p=V.cur.p;V.readyAt=0;sheetAt=0;if(p.t==='fill'){V.cur.sel={c:p.ans[0],e:p.ans[1]};render();document.querySelector('[data-a=decide]').click()}else document.querySelector((p.t==='pick'?'.choice':'.opt')+'[data-v="'+p.ans+'"]').click()})()`;
const b64 = buf => 'data:image/png;base64,' + buf.toString('base64');
const must = async (pg, cond, what) => { if (!(await pg.evaluate(cond))) throw new Error(what); };
// 画面の一部を切り抜く(まわりに余白をつけて)
async function crop(pg, sel, pad = 10, nth = 0) {
  const r = await pg.locator(sel).nth(nth).boundingBox();
  const x = Math.max(0, r.x - pad), y = Math.max(0, r.y - pad);
  return { src: b64(await pg.screenshot()), x, y, w: Math.min(430 - x, r.width + pad * 2), h: r.height + pad * 2 };   // 画面全体を撮り、台紙の上で切り抜く
}

const SHOTS = [
  // ① ステージ1(1+1=4)。効果カードを枠へ運んでいる途中
  async (lang, S) => {
    const pg = await open(lang, S.fresh);
    await pg.evaluate(() => { start('stage', 1); V.cur.sel.c = V.cur.p.ans[0]; render(); }); await pg.waitForTimeout(700);
    const c1 = await crop(pg, '.slot.full.c', 2), c2 = await crop(pg, '.word.e:not([disabled])', 2);
    const card = await pg.locator('.word.e:not([disabled])').first().boundingBox(), slot = await pg.locator('.slot.e').boundingBox();
    const x0 = card.x + card.width / 2, y0 = card.y + card.height / 2, x1 = slot.x + slot.width * 0.62, y1 = slot.y + slot.height * 0.72;
    await pg.mouse.move(x0, y0); await pg.mouse.down(); await pg.mouse.move(x0, y0 - 30, { steps: 3 }); await pg.mouse.move(x1, y1, { steps: 8 }); await pg.waitForTimeout(300);
    await must(pg, () => !!document.querySelector('.ghost-card') && !!document.querySelector('.slot.e.over'), '① カードを運んでいる状態にならない');
    const img = b64(await pg.screenshot()); await pg.mouse.up();
    return { pg, img, eq: true, st: '--rot:-3deg;--top:660px', pops: [{ img: c1, x: 20, y: 1120, w: 620, r: -7 }, { img: c2, x: 690, y: 1740, w: 560, r: 6 }] };
  },
  // ② ステージ46(1+1=4 を含む3つの式)を正解したところ
  async (lang, S) => {
    const pg = await open(lang, S.ch2);
    await pg.evaluate(() => { start('stage', 46); render(); }); await pg.waitForTimeout(700);
    await pg.evaluate(ANSWER); await pg.waitForTimeout(1800);
    await must(pg, () => V.sheet === 'win' && document.querySelectorAll('.eq.ok').length === 3, '② 正解の画面にならない');
    return { pg, img: b64(await pg.screenshot()), st: '--rot:2.5deg;--top:640px', pops: [{ img: await crop(pg, '.eqs', 16), x: 120, y: 1000, w: 1050, r: -3 }] };
  },
  // ③ EX 1 を解いている途中(うしろは EX 2)
  async (lang, S) => {
    const pg = await open(lang, S.after);
    await pg.evaluate(() => { start('ex', 2); render(); }); await pg.waitForTimeout(600); const back = b64(await pg.screenshot());
    await pg.evaluate(() => { start('ex', 1); V.cur.in = ['4', '', '']; V.cur.cell = 1; render(); }); await pg.waitForTimeout(600);
    await must(pg, () => V.cur.p.k === 'sym' && document.querySelectorAll('.cellin').length === 3, '③ EX にならない');
    return { pg, img: b64(await pg.screenshot()), back: { img: back, st: '--w:760;--rot:9deg;--top:700px;--dx:330px' }, st: '--w:860;--rot:-4deg;--top:690px;--dx:-120px', syms: [['●', 130, 760, 230, -8, '#ff6a5c', '#a8261b'], ['▲', 1150, 740, 240, 12, '#5aa8ff', '#1c4f9c'], ['■', 1150, 2120, 210, -14, '#3fd493', '#12714a'], ['★', 130, 2330, 260, -10, '#ffd83d', '#a86f00']], foot: FOOT3[lang] };
  },
  // ④ 前提検定: 10問を実際に解く。時計だけ進めて 3:11 にする(段位はゲームが計算する)
  async (lang, S) => {
    const pg = await open(lang, S.mid);
    await pg.evaluate(() => { V.view = 'home'; render(); }); await pg.waitForTimeout(600);
    await pg.evaluate(() => document.querySelector('[data-a=rank]').click()); await pg.waitForTimeout(700);
    await pg.evaluate(() => { sheetAt = 0; document.querySelector('[data-a=rankgo][data-v=ten]').click(); }); await pg.waitForTimeout(700);
    for (let i = 0; i < 10; i++) { if (i === 9) await pg.evaluate(() => { RK.acc += 191.2 - rkNow(); }); await pg.evaluate(ANSWER); await pg.waitForTimeout(i < 9 ? 800 : 1500); }
    const r = await pg.evaluate(() => V.sheet === 'rankres' && V.cur.pen === 0 ? V.cur.result : null);
    if (!r || r.sec !== 191 || r.g !== 3) throw new Error('④ 検定の結果が想定と違う: ' + JSON.stringify(r));
    return { pg, img: b64(await pg.screenshot()), st: '--rot:3deg;--top:640px', pops: [{ img: await crop(pg, '.grade', 14), x: 250, y: 1930, w: 790, r: -5 }] };
  },
  // ⑤ 成績(能力グラフ)。前提パスの画面
  async (lang, S) => {
    const pg = await open(lang, S.after);
    await pg.evaluate(() => { P.pass = true; P.premium = true; V.view = 'stats'; render(); }); await pg.waitForTimeout(600);
    await must(pg, () => !!document.querySelector('.radar .pv'), '⑤ グラフが出ない');
    return { pg, img: b64(await pg.screenshot()), st: '--rot:-2.5deg;--top:640px', pops: [{ img: await crop(pg, '.radar', 4), x: 180, y: 1010, w: 930, r: 4 }], foot: FOOT[lang] };
  },
  // ⑥ 今月の30問
  async (lang, S) => {
    const pg = await open(lang, S.pack);
    await pg.evaluate(() => { V.ym = ymNow(); V.pw = 0; V.view = 'pack'; render(); }); await pg.waitForTimeout(500);
    await must(pg, () => document.querySelectorAll('.cell.done').length === 11, '⑥ 星がつかない');
    const main = b64(await pg.screenshot());
    await pg.evaluate(() => { start('pack', ymNow() + '-4'); render(); }); await pg.waitForTimeout(700);
    return { pg, img: main, back: { img: b64(await pg.screenshot()), st: '--w:760;--rot:-9deg;--top:720px;--dx:-330px' }, st: '--w:860;--rot:4deg;--top:690px;--dx:120px', syms: [['★', 150, 2260, 270, -14, '#ffd83d', '#a86f00'], ['★', 330, 2470, 170, 12, '#ffd83d', '#a86f00'], ['★', 1160, 760, 190, 14, '#ffd83d', '#a86f00']], foot: FOOT6[lang] };
  },
  // ⑦ 前提ノート
  async (lang, S) => {
    const pg = await open(lang, S.after);
    await pg.evaluate(() => { V.view = 'notes'; V.npage = 0; render(); }); await pg.waitForTimeout(600);
    return { pg, img: b64(await pg.screenshot()), st: '--rot:-3deg;--top:640px', pops: [{ img: await crop(pg, '.notes li.have', 4, 1), x: 40, y: 1180, w: 1210, r: 3 }] };
  },
  // ⑧ ホーム: 今日の1問(解いた日)・連続日数
  async (lang, S) => {
    const pg = await open(lang, S.after);
    await pg.evaluate(() => { V.view = 'home'; render(); }); await pg.waitForTimeout(600);
    return { pg, img: b64(await pg.screenshot()), st: '--rot:2.5deg;--top:640px', pops: [{ img: await crop(pg, '.tcard', 4), x: 60, y: 1630, w: 1170, r: -4 }] };
  },
];

const font = (fs.readFileSync(path.join(root, 'web/head.html'), 'utf8').match(/@font-face\{font-family:"Yusei Digits"[^}]*\}/) || [''])[0];
const comp = await (await browser.newContext({ viewport: { width: 1290, height: 2796 }, deviceScaleFactor: 1 })).newPage();
await comp.goto(TEMPLATE); await comp.addStyleTag({ content: font });
for (const lang of langs) {
  const S = SAVES(lang); fs.mkdirSync(path.join(OUT, lang), { recursive: true });
  for (let i = 0; i < SHOTS.length; i++) {
    const out = path.join(OUT, lang, `0${i + 1}.jpg`), { pg, ...o } = await SHOTS[i](lang, S);
    if (pg.errs.length) throw new Error(`${lang} ${i + 1}: JSエラー ${pg.errs.join(' / ')}`);
    await pg.context().close();
    const [l1, l2] = CAPTIONS[lang][i], size = await comp.evaluate(x => window.setup(x), { ...o, lang, l1, l2, i });
    await comp.waitForTimeout(150); await comp.screenshot({ path: out, type: 'jpeg', quality: 91, timeout: 120000 });
    console.log(`${lang}/0${i + 1}.jpg  見出し ${size}px`);
  }
}
fs.rmSync(RAW, { recursive: true, force: true });
await browser.close(); process.exit(0);
