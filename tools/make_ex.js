// EX 問題(記号の謎解き)を作って web/ex.js に固める。 node tools/make_ex.js
// 種は固定なので、何度流しても同じものができる。公開後は流し直さない(中身が変わると、買った人の記録とずれる)
const C = require('../web/core.js'), fs = require('fs'), path = require('path');
let seed = 20261201; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const ri = n => Math.floor(rnd() * n), pick = a => a[ri(a.length)], shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// 式: [左辺(記号 a〜d か数字の列), 演算子('' なら全部 +), 右辺(記号列か数字)]。右辺が記号2つなら2けたの数
const val = (t, m) => (typeof t === 'number' ? t : t.length === 1 ? m[t] : m[t[0]] * 10 + m[t[1]]);
const holds = (q, m, rule) => C.calc(q[0].map(x => val(x, m)), rule ? [rule] : [], q[1]).v === val(q[2], m);
const SYMS = 'abcd';
function assigns(n) { const out = []; const rec = (m, i, used) => { if (i === n) { out.push(Object.assign({}, m)); return; } for (let d = 0; d < 10; d++) if (!used.has(d)) { m[SYMS[i]] = d; used.add(d); rec(m, i + 1, used); used.delete(d); } }; rec({}, 0, new Set()); return out; }
const AS = { 2: assigns(2), 3: assigns(3), 4: assigns(4) };
const lead0 = (q, m) => typeof q[2] === 'string' && q[2].length === 2 && m[q[2][0]] === 0;
const sols = (eqs, n, rules) => { const out = []; for (const R of rules) for (const m of AS[n]) if (eqs.every(q => !lead0(q, m) && holds(q, m, R))) { out.push([R, m]); if (out.length > 1) return out; } return out; };
function mkEq(n, m, R, o) {
  const s = SYMS.slice(0, n).split(''), k = o.len3 && rnd() < 0.35 ? 3 : 2, L = Array.from({ length: k }, () => (rnd() < 0.82 ? pick(s) : ri(9) + 1));
  if (!L.some(x => typeof x === 'string')) return null;
  const op = o.times && k === 2 && rnd() < 0.3 ? '×' : '', res = C.calc(L.map(x => val(x, m)), [R], op);
  if (!Number.isFinite(res.v) || res.v < 0 || res.v > 99) return null;
  const one = s.find(x => m[x] === res.v); let r = res.v;
  if (one && rnd() < 0.7) r = one; else if (res.v >= 10 && rnd() < o.two) { const a = s.find(x => m[x] === Math.floor(res.v / 10)), b = s.find(x => m[x] === res.v % 10); if (a && b) r = a + b; }
  return { q: [L, op, r], fired: res.fired.some(f => f >= 0), plain: C.calc(L.map(x => val(x, m)), [], op).v !== res.v };
}
const key = q => { const L = q[0].slice(); return JSON.stringify([L.sort(), q[1], q[2]]); };
function genSym(n, o, R, rules) {
  for (let t = 0; t < 4000; t++) {
    const m = {}; shuf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n).forEach((d, i) => { m[SYMS[i]] = d; });
    const E = []; for (let k = 0; k < 40 && E.length < o.eqs; k++) { const e = mkEq(n, m, R, o); if (e && !E.some(x => key(x.q) === key(e.q))) E.push(e); }
    if (E.length < o.eqs || E.filter(e => e.plain).length < 2 || !E.some(e => !e.fired)) continue;
    // 1本の式だけで1つの記号が決まりすぎない: 数字だけの右辺＋記号1種の式は1本まで
    if (E.filter(e => typeof e.q[2] === 'number' && new Set(e.q[0].filter(x => typeof x === 'string')).size === 1).length > 1) continue;
    const eqs = E.map(e => e.q); if (new Set(eqs.flatMap(q => [...q[0], ...String(q[2]).split('')]).filter(x => SYMS.includes(x))).size < n) continue;
    const so = sols(eqs, n, rules); if (so.length !== 1) continue;
    if (eqs.some((_, i) => sols(eqs.filter((_, j) => j !== i), n, rules).length === 1)) continue;   // どの式も要る
    if (sols(eqs, n, [null]).length) continue;                                                       // ふつうの計算では解けない
    return { eqs, ans: SYMS.slice(0, n).split('').map(x => m[x]) };
  }
  return null;
}
// 謎の演算 ☆。候補の式のどれが例に合っても、答えが同じになる問題だけ採る
const LIB = []; const add = (txt, f) => LIB.push({ txt, f });
for (let k = -5; k <= 9; k++) { const s = k > 0 ? ` + ${k}` : k < 0 ? ` − ${-k}` : ''; add('a + b' + s, (a, b) => a + b + k); add('a × b' + s, (a, b) => a * b + k); add('a × 2 + b' + s, (a, b) => 2 * a + b + k); add('a + b × 2' + s, (a, b) => a + 2 * b + k); add('a × a + b' + s, (a, b) => a * a + b + k); add('a + b × b' + s, (a, b) => a + b * b + k); add('a × 3 + b' + s, (a, b) => 3 * a + b + k); add('a + b × 3' + s, (a, b) => a + 3 * b + k); add('(a + b) × 2' + s, (a, b) => 2 * (a + b) + k); add('(a + b) × 3' + s, (a, b) => 3 * (a + b) + k); add('a × b × 2' + s, (a, b) => 2 * a * b + k); add('a × a + b × b' + s, (a, b) => a * a + b * b + k); add('a × b + a' + s, (a, b) => a * b + a + k); add('a × b + b' + s, (a, b) => a * b + b + k); add('a × b + a + b' + s, (a, b) => a * b + a + b + k); add('a × a' + s, (a, b) => a * a + k); add('b × b' + s, (a, b) => b * b + k); add('a × 2' + s, a => 2 * a + k); add('b × 2' + s, (a, b) => 2 * b + k); add('a × a − b' + s, (a, b) => a * a - b + k); add('b × b − a' + s, (a, b) => b * b - a + k); add('a × b − a' + s, (a, b) => a * b - a + k); add('a × b − b' + s, (a, b) => a * b - b + k); add('a × 10 + b' + s, (a, b) => 10 * a + b + k); add('a + b × 10' + s, (a, b) => a + 10 * b + k); add('a × 2 − b' + s, (a, b) => 2 * a - b + k); add('b × 2 − a' + s, (a, b) => 2 * b - a + k); add('max' + s, (a, b) => Math.max(a, b) + k); add('min' + s, (a, b) => Math.min(a, b) + k); add('diff' + s, (a, b) => Math.abs(a - b) + k); add('maxmax' + s, (a, b) => Math.max(a, b) ** 2 + k); add('diff2' + s, (a, b) => (a - b) ** 2 + k); add('aabb' + s, (a, b) => a * a - b * b + k); }
const OPS = [['a × b + 1', 1], ['a × 2 + b', 1], ['a + b × 2 + 1', 1], ['(a + b) × 2', 1], ['a × b + a', 1], ['a × a + b', 1], ['a × b − 1', 1], ['a + b × 3', 1], ['a × b + a + b', 2], ['a × a − b', 2], ['a + b × b', 2], ['(a + b) × 3 − 1', 2], ['a × b × 2 + 1', 2], ['a × a + b × b', 2], ['a × b − b', 2], ['a × 3 + b − 2', 2], ['b × b − a', 2], ['a × 10 + b + 1', 2], ['a × b + b − 1', 2], ['(a + b) × 2 − 3', 2]];
function genOp(txt, nest) {
  const f = LIB.find(x => x.txt === txt).f;
  for (let t = 0; t < 3000; t++) {
    const ex = [], used = new Set(); while (ex.length < 4) { const a = ri(6) + 1, b = ri(6) + 1; if (a === b && rnd() < 0.8) continue; const k = a + ',' + b; if (used.has(k)) continue; used.add(k); ex.push([a, b, f(a, b)]); }
    if (ex.some(e => e[2] < 0 || e[2] > 99)) continue;
    let qa = ri(7) + 2, qb = ri(7) + 1, qc = ri(3) + 1; if (used.has(qa + ',' + qb)) continue;
    const go = g => (nest ? g(g(qa, qb), qc) : g(qa, qb)), A = go(f); if (nest && (qa > 3 || qb > 3)) continue; if (A < 0 || A > 999 || (!nest && A > 99)) continue;
    const fit = LIB.filter(x => ex.every(e => x.f(e[0], e[1]) === e[2])); if (fit.some(x => go(x.f) !== A)) continue;
    // 例は、いらないものを減らす(3本以上は残す)
    const e3 = ex.slice(0, 3), fit3 = LIB.filter(x => e3.every(e => x.f(e[0], e[1]) === e[2])), use = fit3.every(x => go(x.f) === A) ? e3 : ex;
    return { ex: use, ask: nest ? [qa, qb, qc] : [qa, qb], ans: [A], txt };
  }
  return null;
}
const RULES1 = [['same', '4'], ['even', 'plus1'], ['odd', 'dbl'], ['big', 'same'], ['same', 'dbl'], ['near', 'ten'], ['big', 'big'], ['sum10', '0'], ['any', 'plus1'], ['even', 'mul'], ['near', 'mul'], ['odd', 'right'], ['same', 'ten'], ['any', 'dbl'], ['even', 'dbl'], ['big', 'right'], ['odd', 'plus1'], ['dbl', 'ten'], ['near', 'dbl'], ['same', 'x5'], ['even', '0'], ['big', 'plus1']].filter(x => !C.badRule(x[0], x[1]));
const out = [], need = [];   // [種類, 難しさ]
for (let i = 0; i < 50; i++) need.push(i < 5 ? ['sym', 'op', 'sym', 'op', 'both'][i] : i < 20 ? (i % 2 ? 'sym' : 'op') : i < 35 ? ['sym', 'both', 'op'][i % 3] : ['both', 'sym', 'both', 'op'][i % 4]);
let r = 0, op1 = shuf(OPS.filter(x => x[1] === 1)), op2 = shuf(OPS.filter(x => x[1] === 2)), oi = 0; const seen = new Set();
need.forEach((k, i) => {
  for (let t = 0; t < 200; t++) {
    let p = null;
    if (k === 'op') { const L = op1.concat(op2), txt = i === 1 ? 'a × b + 1' : L[(oi++) % L.length][0]; const q = genOp(txt, i >= 24); if (q) p = { t: 'ex', k, rules: [], ...q }; }
    else {
      const R = i === 0 ? ['same', '4'] : i === 4 ? ['same', 'dbl'] : RULES1[(r++) % RULES1.length], n = i < 5 ? (i === 4 ? 2 : 3) : i < 30 ? 3 : 4, o = { eqs: n === 2 ? 3 : n + (k === 'both' && n < 4 ? 1 : 0), len3: i >= 12, times: i >= 8, two: i >= 8 ? 0.8 : 0 };
      if (k === 'sym') { const q = genSym(n, o, R, [R]); if (q) p = { t: 'ex', k, rules: [R], ...q }; }
      else { const opts = shuf([R, ...shuf(RULES1.filter(x => x.join() !== R.join())).slice(0, 2)]), q = genSym(n, o, R, opts); if (q) p = { t: 'ex', k, rules: [R], opts, oi: opts.findIndex(x => x.join() === R.join()), ...q }; }
    }
    if (p) { const id = JSON.stringify([p.eqs || p.ex, p.ask]); if (!seen.has(id)) { seen.add(id); out.push(p); return; } }
  }
  throw new Error('作れない ' + i + ' ' + k);
});
fs.writeFileSync(path.join(__dirname, '../web/ex.js'), '// EX 問題50問(tools/make_ex.js が作る。手で直さない。公開後は作り直さない)\nconst EX_DATA = ' + JSON.stringify(out) + ";\nif (typeof module !== 'undefined') module.exports = EX_DATA;\n");
console.log(out.length, 'sym', out.filter(x => x.k === 'sym').length, 'op', out.filter(x => x.k === 'op').length, 'both', out.filter(x => x.k === 'both').length);
const G = { a: '●', b: '▲', c: '■', d: '◆' }, sh = x => String(x).replace(/[abcd]/g, y => G[y]);
out.forEach((p, i) => { if (i < 8 || i % 9 === 0 || i > 46) console.log('EX' + (i + 1), p.k, p.k === 'op' ? p.ex.map(e => `${e[0]}☆${e[1]}=${e[2]}`).join('  ') + '  ' + p.ask.join('☆') + '=? ' : (p.opts || p.rules).map(x => x.join('>')).join(' | ') + '  ' + p.eqs.map(q => q[0].map(sh).join(q[1] || '+') + '=' + sh(q[2])).join('  '), '→', p.ans.join(','), p.txt || ''); });
