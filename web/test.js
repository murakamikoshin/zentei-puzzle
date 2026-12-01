// 検算: 正解が1通りか、つまらない問題が混ざっていないか
const { calc, passes, placements, stage, daily, endless, sum, badRule } = require('./core.js');
const C = require('./core.js');
let bad = 0; const fail = (m, id) => { bad++; if (bad < 30) console.log('BAD', m, id); };
const st = { fill: 0, calc: 0, pick: 0, combos: {}, oneEq: 0, firstEq: 0, fillN: 0, nan: 0 };
function check(p, id, count) {
  if (count) st[p.t]++;
  if (p.t === 'fill') {
    const pl = placements(p.hand), ok = pl.filter(x => passes(p.eqs, [x]));
    if (ok.length !== 1 || ok[0].join() !== p.ans.join()) fail('fill unique', id);
    if (badRule(p.ans[0], p.ans[1])) fail('noop answer', id);
    if (count) { st.fillN++; st.combos[pl.length] = (st.combos[pl.length] || 0) + 1;
      if (p.eqs.some(q => pl.filter(x => passes([q], [x])).length === 1)) st.oneEq++;
      if (pl.filter(x => passes([p.eqs[0]], [x])).length === 1) st.firstEq++; }
    for (const x of pl) for (const [e, , o] of p.eqs) if (!Number.isFinite(calc(e, [x], o).v)) st.nan++;
  } else if (p.t === 'pick') {
    const ok = p.choices.map(c => passes(p.eqs, [c])); if (ok.filter(Boolean).length !== 1 || !ok[p.ans]) fail('pick unique', id);
    if (p.choices.some(c => badRule(c[0], c[1]))) fail('pick noop', id);
  } else {
    const res = calc(p.eq, p.rules, p.ops); if (p.opts[p.ans] !== res.v || new Set(p.opts).size !== 4 || res.v === calc(p.eq, [], p.ops).v) fail('calc', id);
    if (p.rules.some(x => badRule(x[0], x[1]))) fail('calc noop', id);
    if (new Set(res.fired.filter(f => f >= 0)).size < p.rules.length) fail('calc unused rule', id);
  }
  const eqs = p.eqs || [[p.eq]], conds = p.t === 'fill' ? p.hand.filter(h => h[0] === 'c').map(h => h.slice(2)) : p.t === 'pick' ? p.choices.map(c => c[0]) : p.rules.map(x => x[0]);
  if (conds.some(c => c === '4' || c === '0') && eqs.some(q => q[0].length > 2)) fail('4/0 with long eq', id);
  if (conds.includes('same3') && eqs.some(q => q[0].length > 3)) fail('same3 with 4 terms', id);
  if (p.eqs && calc(p.eqs[0][0], [], p.eqs[0][2]).v === p.eqs[0][1]) fail('first eq plain', id);
}
let t0 = Date.now(); for (let n = 1; n <= 300; n++) check(stage(n), 's' + n, true);
console.log('stages', Date.now() - t0, 'ms', JSON.stringify(st));
console.log('fill: 式1本で決まる', (st.oneEq / st.fillN * 100).toFixed(1) + '%', ' 1本目だけで決まる', (st.firstEq / st.fillN * 100).toFixed(1) + '%');
t0 = Date.now(); for (let d = 0; d < 730; d++) check(daily(new Date(Date.UTC(2026, 10, 21) + d * 864e5).toISOString().slice(0, 10)), 'd' + d);
console.log('daily', Date.now() - t0, 'ms');
t0 = Date.now(); let mm = 0; for (let m = 0; m < 24; m++) { const ym = `${2026 + Math.floor((11 + m) / 12)}-${String((11 + m) % 12 + 1).padStart(2, '0')}`; for (let i = 0; i < 30; i++) { const a = Date.now(); check(C.monthly(ym, i), ym + '#' + i); mm = Math.max(mm, Date.now() - a);
  for (let k = 1; k <= 4 && k <= i; k++) if (C.semKey(C.monthly(ym, i)) === C.semKey(C.monthly(ym, i - k)) || C.eqOverlap(C.monthly(ym, i), C.monthly(ym, i - k))) fail('month near dup', ym + '#' + i); } }
console.log('monthly', Date.now() - t0, 'ms, max', mm);
t0 = Date.now(); let mx = 0; for (let k = 0; k < 3000; k++) { const a = Date.now(); check(endless(k % 40), 'e' + k); mx = Math.max(mx, Date.now() - a); }
console.log('endless', Date.now() - t0, 'ms, max', mx, 'ms/問  nan placements', st.nan, ' bad', bad);
if (mx > 300) fail('endless too slow ' + mx + 'ms', 'perf');

// 計算のきまりを、手で書いた答えと照らす(calc が自分で自分を検算しないように)
const HAND = [
  [[3, 4], [['times', 'same']], 3, '×'], [[3, 4], [['times', 'same']], 7], [[3, 3], [['same', 'plus1']], 10, '×'], [[9, 4], [['big', 'dbl']], 10, '−'], [[2, 3, 4], [['add', 'mul']], 24, '+×'], [[2, 2, 2], [['same3', 'x5']], 10, '××'], [[5, 2], [], 3, '−'], [[3, 4, 2], [], 14, '×+'],
  [[1, 1], [['same', '4']], 4], [[2, 3], [['same', '4']], 5], [[1, 3, 2], [['4', 'big']], 4], [[2, 2, 2], [['same3', 'x5']], 10],
  [[3, 3, 4], [['same', 'mul']], 13], [[5, 3, 4], [['dbl', 'plus1']], 13], [[8, 8, 8], [['dbl', 'plus1']], 25], [[3, 5], [['odd', 'even']], 8],
  [[1, 2], [['odd', 'even']], 3], [[2, 4], [['even', 'odd']], 7], [[6, 4], [['sum10', 'ten']], 10], [[4, 5], [['near', 'right']], 5],
  [[7, 3], [['big', 'same']], 7], [[1, 1, 4], [['same', '4']], 4], [[1, 2, 3], [['any', 'plus1']], 8], [[0, 5], [['0', 'x5']], 0],
  [[3, 6, 2], [['any', 'mul'], ['dbl', 'ten']], 36], [[3, 6, 2], [['dbl', 'ten'], ['any', 'mul']], 20],
];
for (const [e, r, want, o] of HAND) { const got = calc(e, r, o).v; if (got !== want) fail(`hand ${e.join('+')} ${JSON.stringify(r)} = ${got}, want ${want}`, 'hand'); }

// 近い重複: 5問以内の同じ式・4問以内の同じ意味の答え・章の中で同じ意味が3回以上(導入の固定問題どうしは除く)
{ const S = C.stage, near = [];
  for (let n = 2; n <= 300; n++) for (let k = 1; k <= 5 && n - k >= 1; k++) {
    const p = S(n), q = S(n - k); if (C.FIXED[n] && C.FIXED[n - k]) continue;
    if (C.eqOverlap(p, q)) near.push('式' + (n - k) + '/' + n);
    if (k <= 4 && C.semKey(p) === C.semKey(q)) near.push('答' + (n - k) + '/' + n);
  }
  for (let ch = 1; ch <= 10; ch++) { const m = {}; for (let n = ch * 30 - 29; n <= ch * 30; n++) { const k = C.semKey(S(n)); m[k] = (m[k] || 0) + 1; if (m[k] === 3) near.push('3回' + n); } }
  console.log('近い重複', near.length ? near.join(' ') : 'なし'); if (near.length) bad++; }
// 指紋: 公開後に問題の中身が変わっていないか。変えるつもりで変えたときだけ tests/fingerprint.json を作り直す(node web/test.js --update)
const crypto = require('crypto'), fs = require('fs'), fp = require('path').join(__dirname, '../tests/fingerprint.json');
const hash = x => crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
const now = { stages: hash(Array.from({ length: 300 }, (_, i) => stage(i + 1))), daily: hash(Array.from({ length: 1100 }, (_, d) => daily(new Date(Date.UTC(2026, 10, 1) + d * 864e5).toISOString().slice(0, 10)))), monthly: hash(['2026-12', '2027-01', '2027-06'].map(ym => Array.from({ length: 30 }, (_, i) => C.monthly(ym, i)))) };
if (process.argv.includes('--update')) { fs.writeFileSync(fp, JSON.stringify(now, null, 2) + '\n'); console.log('fingerprint updated', now); }
else { const old = JSON.parse(fs.readFileSync(fp, 'utf8')); for (const k of Object.keys(now)) if (old[k] !== now[k]) fail(`fingerprint ${k} changed (${old[k]} -> ${now[k]}). 公開済みの問題が変わる。意図した変更なら --update`, 'fp'); }
console.log(bad ? `NG ${bad}件` : 'OK'); process.exit(bad ? 1 : 0);
