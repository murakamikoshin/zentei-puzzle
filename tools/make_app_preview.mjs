// App Store の紹介動画(アプリプレビュー)を作る。886x1920・30fps・約27秒・H.264 + AAC(音つき)。
//   使い方: node tools/make_app_preview.mjs            (7言語)
//           node tools/make_app_preview.mjs ja en
//   出力:   docs/store_preview/<言語>.mp4 (大きいので git には入れない)
// 中身は web/index.html(アプリが表示しているのと同じファイル)を、1コマずつ操作して撮ったもの。
// 動き(CSS アニメーション)は止めて、コマごとに 1/30 秒ずつ進める。だから、遅い Mac でもなめらかに写る。
// 足しているのは、見出しの文字・指の印・場面の切り替わりだけ。音は自分で合成(権利の心配がないように、曲は使わない)。
import { chromium } from '/Users/murakami/.local/playwright/node_modules/playwright/index.mjs';
import { fileURLToPath } from 'url'; import path from 'path'; import fs from 'fs'; import os from 'os'; import { spawn, spawnSync } from 'child_process';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..'), FF = path.join(os.homedir(), '.local/bin/ffmpeg');
const OUT = path.join(root, 'docs/store_preview'), FPS = 30; fs.mkdirSync(OUT, { recursive: true });
const CAP = {
  ja: ['1+1=4？', 'カードで「前提」を作る', 'ひらめけば、ぜんぶ正しくなる', '●▲■ に入る数字は？', '10問で、あなたの段位', '毎月、新しい30問', '今日の1問、解ける？'],
  en: ['1+1=4?', 'Make the rule with two cards', 'One idea makes it all true', 'What are ● ▲ ■ ?', '10 puzzles, one grade', '30 new puzzles every month', 'Can you solve today’s?'],
  'zh-Hans': ['1+1=4？', '用卡片定规则', '灵光一闪，全部成立', '●▲■ 是什么数？', '10题测出你的段位', '每月30道新题', '今天的一题，你会吗？'],
  'zh-Hant': ['1+1=4？', '用卡片定規則', '靈光一閃，全部成立', '●▲■ 是什麼數？', '10題測出你的段位', '每月30道新題', '今天的一題，你會嗎？'],
  ko: ['1+1=4?', '카드로 규칙을 만들어요', '번뜩이면 전부 성립!', '●▲■에 들어갈 숫자는?', '10문제로 내 단 확인', '매달 새로운 30문제', '오늘의 문제, 풀 수 있나요?'],
  es: ['¿1+1=4?', 'Crea la regla con dos cartas', 'Una idea y todo cuadra', '¿Qué son ● ▲ ■ ?', '10 retos, una nota', '30 retos nuevos cada mes', '¿Resuelves el de hoy?'],
  pt: ['1+1=4?', 'Crie a regra com duas cartas', 'Uma ideia e tudo bate', 'O que são ● ▲ ■ ?', '10 desafios, uma nota', '30 desafios novos por mês', 'Resolve o de hoje?'],
};
const LOCALE = { ja: 'ja-JP', en: 'en-US', 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW', ko: 'ko-KR', es: 'es-MX', pt: 'pt-BR' };
const langs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(CAP);
const OVERLAY = `
  #cap{position:fixed;left:0;right:0;z-index:60;text-align:center;pointer-events:none;font-weight:800;line-height:1.2;padding:0 14px}
  #cap span{display:inline-block;background:linear-gradient(#fff27a,#ffb52e);color:#2a1a00;border-radius:16px;padding:9px 18px;font-size:25px;box-shadow:0 0 0 3px #0d241b,0 12px 28px rgba(0,0,0,.5);white-space:nowrap}
  #cap.capbig span{background:none;box-shadow:none;color:#ffd83d;text-shadow:0 5px 0 #0d241b,0 0 34px rgba(255,216,61,.5);font-family:"Yusei Digits","Hiragino Sans",system-ui;font-weight:400;font-size:84px;padding:0}
  #dot{position:fixed;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;z-index:70;pointer-events:none;background:rgba(255,255,255,.3);border:2.5px solid rgba(255,255,255,.75)}
  #wipe{position:fixed;inset:-20% -60%;z-index:80;pointer-events:none;background:linear-gradient(90deg,#8c5528,#b9793f 12%,#2c5a47 12.5%,#234a3a 87.5%,#b9793f 88%,#8c5528);transform:translateX(120%) skewX(-12deg)}
  main{padding-top:56px!important;padding-bottom:34px!important}.home{padding-top:70px!important}`;

async function make(lang) {
  const browser = await chromium.launch({ channel: 'chrome' });
  const ctx = await browser.newContext({ viewport: { width: 443, height: 960 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: LOCALE[lang], colorScheme: 'dark' });
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const daily = {}; for (let i = 1; i < 9; i++) { const d = new Date(); d.setDate(d.getDate() - i); daily[ymd(d)] = 1; }
  const stars = {}; for (let i = 1; i <= 75; i++) stars[i] = i % 5 ? 3 : 2; const ym = ymd(new Date()).slice(0, 7);
  const save = { lang, hints: 5, stars, daily, best: 14, rankBest: 4, rankSec: 230, pku: { [ym]: 12 }, pk: Object.fromEntries(Array.from({ length: 8 }, (_, i) => [ym + '-' + (i + 1), 3])) };
  await ctx.addInitScript(s => { window.webkit = { messageHandlers: { native: { postMessage: () => {} } } }; localStorage.setItem('zentei-v2', JSON.stringify(s)); }, save);
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + path.join(root, 'web/index.html')); await pg.addStyleTag({ content: OVERLAY });
  await pg.evaluate(() => { P.sound = false; P.bgm = false; document.body.insertAdjacentHTML('beforeend', '<div id="cap"></div><div id="dot" style="opacity:0"></div><div id="wipe"></div>'); return document.fonts.ready; });
  const tmp = path.join(os.tmpdir(), `zentei-pv-${lang}.mp4`);
  const ff = spawn(FF, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-maxrate', '12M', '-bufsize', '24M', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '4.0', '-r', String(FPS), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, ng) => ff.on('close', c => (c ? ng(new Error('ffmpeg ' + c)) : ok())));
  let frame = 0; const sounds = [];   // [秒, 種類]
  const snd = k => sounds.push([frame / FPS, k]);
  // 1コマ: 全アニメーションを止めて、生まれてからのコマ数ぶん進めてから撮る
  async function shoot(st = {}) {
    await pg.evaluate(({ f, fps, st }) => {
      for (const a of document.getAnimations()) { if (a.__f === undefined) { a.__f = f; a.pause(); } const end = a.effect.getComputedTiming().endTime, t = (f - a.__f) * 1000 / fps; a.currentTime = Math.min(t, Number.isFinite(end) ? end : t); }
      const d = document.getElementById('dot'); if (st.x !== undefined) { d.style.left = st.x + 'px'; d.style.top = st.y + 'px'; d.style.opacity = st.o === undefined ? 1 : st.o; d.style.transform = `scale(${st.s || 1})`; } else d.style.opacity = 0;
      const c = document.getElementById('cap'); if (st.cap) { const k = Math.min(1, st.capT / 8), e = 1 - Math.pow(1 - k, 3); c.className = st.big ? 'capbig' : ''; c.style.top = st.capY + 'px'; if (c.dataset.t !== st.cap) { c.dataset.t = st.cap; c.innerHTML = '<span></span>'; c.firstChild.textContent = st.cap; let z = st.big ? 84 : 25; while (c.firstChild.offsetWidth > 415 && z > 12) c.firstChild.style.fontSize = --z + 'px'; } c.style.opacity = e * (st.capO === undefined ? 1 : st.capO); c.style.transform = `translateY(${(1 - e) * 22}px) scale(${0.9 + 0.1 * e})`; } else { c.style.opacity = 0; }
      const w = document.getElementById('wipe'); w.style.transform = `translateX(${st.wipe === undefined ? 130 : st.wipe}%) skewX(-12deg)`;
    }, { f: frame, fps: FPS, st });
    const buf = await pg.screenshot({ type: 'jpeg', quality: 95, animations: 'allow' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    frame++;
  }
  const C = CAP[lang]; let cur = { cap: '', capT: 0, capY: 120, big: false }, pos = { x: 330, y: 760 };
  const capSt = () => (cur.cap ? { cap: cur.cap, capT: cur.capT++, capY: cur.capY, big: cur.big } : {});
  const setCap = (t, y, big = false) => { cur = { cap: t, capT: 0, capY: y, big }; };
  const hold = async sec => { for (let i = 0; i < Math.round(sec * FPS); i++) await shoot(capSt()); };
  const ease = k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  const box = async sel => { const b = await pg.locator(sel).first().boundingBox(); if (!b) throw new Error('ない: ' + sel); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
  async function move(to, sec, o = {}) { const a = pos, n = Math.max(1, Math.round(sec * FPS)); for (let i = 1; i <= n; i++) { const k = ease(i / n); pos = { x: a.x + (to.x - a.x) * k, y: a.y + (to.y - a.y) * k }; if (o.drag) await pg.mouse.move(pos.x, pos.y); await shoot({ ...capSt(), x: pos.x, y: pos.y, s: o.drag ? 0.85 : 1, o: o.fade ? Math.min(1, i / 5) : 1 }); } }
  async function tap(sel, sec = 0.4, sound = 'place') {
    await move(await box(sel), sec, { fade: true });
    for (const s of [0.9, 0.78]) await shoot({ ...capSt(), x: pos.x, y: pos.y, s });
    await pg.evaluate(q => { V.readyAt = 0; sheetAt = 0; V.hintAt = 0; document.querySelector(q).click(); }, sel); if (sound) snd(sound);
    for (const s of [0.82, 0.92, 1]) await shoot({ ...capSt(), x: pos.x, y: pos.y, s });
  }
  async function drag(src, dst, sec) {
    await move(await box(src), 0.35, { fade: true }); await pg.mouse.move(pos.x, pos.y); await pg.mouse.down(); await shoot({ ...capSt(), x: pos.x, y: pos.y, s: 0.82 });
    await pg.mouse.move(pos.x, pos.y - 16); await move(await box(dst), sec, { drag: true }); await pg.mouse.up(); snd('place'); for (let i = 0; i < 4; i++) await shoot({ ...capSt(), x: pos.x, y: pos.y, s: 0.9 });
  }
  // 赤い帯がさっと通って、次の場面に変わる
  async function cut(code, cap, y, big) {
    snd('whoosh'); for (let i = 0; i < 7; i++) await shoot({ ...capSt(), wipe: 130 - i * 21 });
    await pg.evaluate(c => { eval(c); V.readyAt = 0; render(); }, code); cur.cap = ''; if (cap) setCap(cap, y, big);
    for (let i = 0; i < 8; i++) await shoot({ ...(i > 3 ? capSt() : {}), wipe: -4 - i * 21 });
  }
  // ---- 場面 ----
  await pg.evaluate(() => { P.stars = { }; start('stage', 1); P.stars = {}; render(); });
  setCap(C[0], 190, true); await hold(1.5);                                                     // 1+1=4？
  setCap(C[1], 190); await drag('.word.c:not([disabled])', '.slot.c', 0.55); await drag('.word.e:not([disabled])', '.slot.e', 0.55);
  await tap('[data-a=decide]', 0.35, 'win'); await hold(1.7);
  await pg.evaluate(s => { P.stars = s; }, stars);
  // 場面2: 3つの式。まず惜しい答え → 正しい答え
  await cut("P.stars=Object.assign({},P.stars);delete P.stars[46];start('stage',46)", C[2], 168);
  const p46 = await pg.evaluate(() => V.cur.p), wrongC = p46.hand.filter(h => h[0] === 'c' && h.slice(2) !== p46.ans[0])[0];
  if (wrongC) { await tap(`.word[data-v="${wrongC}"]`, 0.35); await tap(`.word[data-v="e:${p46.ans[1]}"]`, 0.28); await tap('[data-a=decide]', 0.28, 'miss'); await hold(0.7); await tap('.slot.full.c', 0.28, 'lift'); await tap(`.word[data-v="c:${p46.ans[0]}"]`, 0.28); }
  else { await tap(`.word[data-v="c:${p46.ans[0]}"]`, 0.35); await tap(`.word[data-v="e:${p46.ans[1]}"]`, 0.28); }
  await tap('[data-a=decide]', 0.28, 'win'); await hold(1.5);
  // 場面3: EX 1
  await cut("start('ex',1)", C[3], 205); await hold(0.5);
  const ans = await pg.evaluate(() => V.cur.p.ans); for (const d of ans) await tap(`[data-a=exkey][data-v="${d}"]`, 0.3);
  await tap('[data-a=exgo]', 0.28, 'win'); await hold(1.4);
  // 場面4: 段位(結果は、ゲームの計算をそのまま使う)
  await cut("V.rk='ten';start('rank',9);V.cur.won=true;const pp=V.cur.p;if(pp.t==='fill')V.cur.sel={c:pp.ans[0],e:pp.ans[1]};V.cur.result={sec:191,g:gradeOf(191),best:true};P.rankBest=gradeOf(191);P.rankSec=191;RK.acc=191;RK.from=0;V.sheet='rankres'", C[4], 168); snd('win'); await hold(1.7);
  // 場面5: 今月の30問
  await cut("V.sheet=null;V.ym=ymNow();V.pw=0;V.view='pack'", C[5], 700); await hold(1.5);
  // 場面6: ホーム
  await cut("V.view='home'", C[6], 96); await hold(0.4); await tap('[data-a=daily]', 0.5, null); snd('next'); await pg.evaluate(() => { V.cur.msg = ''; render(); }); await hold(0.5);
  ff.stdin.end(); await done; if (errs.length) throw new Error(lang + ' JSエラー: ' + errs.join(' / '));
  await browser.close();
  const sec = frame / FPS; if (sec < 15 || sec > 30) throw new Error(`${lang}: 長さ ${sec.toFixed(1)}秒(15〜30秒でない)`);
  const wav = path.join(os.tmpdir(), `zentei-pv-${lang}.wav`); fs.writeFileSync(wav, audio(sec, sounds));
  const out = path.join(OUT, `${lang}.mp4`);
  const r = spawnSync(FF, ['-y', '-loglevel', 'error', '-i', tmp, '-i', wav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2', '-shortest', '-movflags', '+faststart', out]); if (r.status) throw new Error(String(r.stderr));
  fs.rmSync(tmp); fs.rmSync(wav); console.log(`${lang}.mp4 ${sec.toFixed(1)}秒 ${(fs.statSync(out).size / 1e6).toFixed(1)}MB`);
}
// 音: やわらかい和音の伴奏(自作)と、ゲームと同じ高さの効果音
function audio(sec, sounds) {
  const SR = 48000, n = Math.round(sec * SR), buf = new Float32Array(n);
  const note = (t, f, d, v, harm = 0.25) => { const s = Math.round(t * SR); for (let i = 0; i < d * SR && s + i < n; i++) { const x = i / SR, env = Math.min(1, x / 0.012) * Math.exp(-x * 3.2 / d); buf[s + i] += v * env * (Math.sin(2 * Math.PI * f * x) + harm * Math.sin(4 * Math.PI * f * x) + harm * 0.4 * Math.sin(6 * Math.PI * f * x)); } };
  const chords = [[130.81, 261.63, 329.63, 392, 493.88], [110, 220, 261.63, 329.63, 392], [87.31, 174.61, 261.63, 349.23, 440], [98, 196, 246.94, 293.66, 392]], beat = 0.5;
  for (let b = 0; b * beat < sec - 1; b++) { const c = chords[Math.floor(b / 4) % 4], t = b * beat; if (b % 4 === 0) note(t, c[0], 2.4, 0.1); note(t, c[1 + [0, 2, 1, 3][b % 4]], 1.1, 0.055); if (b % 2) note(t + beat / 2, c[1 + (b % 3)], 0.8, 0.03); }
  for (const [t, k] of sounds) {
    if (k === 'place') note(t, 420, 0.12, 0.16, 0.1); else if (k === 'lift') note(t, 450, 0.1, 0.08, 0); else if (k === 'next') note(t, 640, 0.12, 0.1, 0);
    else if (k === 'miss') note(t, 196, 0.3, 0.2, 0.1); else if (k === 'win') [660, 880, 1320].forEach((f, i) => note(t + i * 0.09, f, 0.5, 0.16, 0.05));
    else if (k === 'whoosh') { const s = Math.round(t * SR); let lp = 0; for (let i = 0; i < 0.42 * SR && s + i < n; i++) { const x = i / (0.42 * SR); lp += ((Math.random() * 2 - 1) - lp) * (0.05 + 0.25 * x); buf[s + i] += lp * Math.sin(Math.PI * x) * 0.2; } }
  }
  const out = Buffer.alloc(44 + n * 4); out.write('RIFF', 0); out.writeUInt32LE(36 + n * 4, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22); out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { const x = i / SR, fade = Math.min(1, x / 0.6, (sec - x) / 1.2), v = Math.round(Math.tanh(buf[i] * 1.2) * 0.85 * Math.max(0, fade) * 32767); out.writeInt16LE(v, 44 + i * 4); out.writeInt16LE(v, 46 + i * 4); }
  return out;
}
for (const l of langs) { if (!CAP[l]) throw new Error('知らない言語: ' + l); await make(l); }
process.exit(0);
