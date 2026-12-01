// ---- 前提パズル コア: 計算エンジンと問題生成 (ブラウザ / Node 共通) ----
const sum = w => w.reduce((a, b) => a + b, 0);
// 演算子: 足し算・かけ算・ひき算(ひき算は答えがマイナスにならない式だけ)
const OPS = { '+': (a, b) => a + b, '×': (a, b) => a * b, '−': (a, b) => a - b };
const opsOf = (o, n) => { const out = new Array(n); for (let i = 0; i < n; i++) out[i] = (o && o[i]) || '+'; return out; };
// ふつうに計算した答え(左から順に)
const plainOf = (w, o) => { let v = w[0]; for (let i = 1; i < w.length; i++) v = OPS[(o && o[i - 1]) || '+'](v, w[i]); return v; };
// 条件 c(w, o) / 効果 e(w, o)。w は数、o はその間の演算子。効果は「ふつうの答え」をもとに変える
const WORDS = {
  '4': { c: w => w[0] === 4 || w[1] === 4, e: () => 4 },
  '0': { c: w => w[0] === 0 || w[1] === 0, e: () => 0 },
  same: { c: w => w[0] === w[1], e: w => w[0] },
  even: { c: w => w[0] % 2 === 0 && w[1] % 2 === 0, e: (w, o) => { const s = plainOf(w, o); return Math.abs(s % 2) === 1 ? s + 1 : s; } },
  odd: { c: w => w[0] % 2 === 1 && w[1] % 2 === 1, e: (w, o) => { const s = plainOf(w, o); return Math.abs(s % 2) === 1 ? s : s + 1; } },
  big: { c: w => w[0] > w[1], e: w => Math.max(...w) },
  dbl: { c: w => w[0] !== w[1] && (w[0] === 2 * w[1] || w[1] === 2 * w[0]), e: (w, o) => plainOf(w, o) * 2 },
  near: { c: w => Math.abs(w[0] - w[1]) === 1 },
  sum10: { c: w => w[0] + w[1] === 10 },
  same3: { n: 3, c: w => w[0] === w[1] && w[1] === w[2] },
  any: { c: () => true },
  add: { c: (w, o) => o[0] === '+' },
  times: { c: (w, o) => o[0] === '×' },
  minus: { c: (w, o) => o[0] === '−' },
  mul: { e: w => w.reduce((a, b) => a * b, 1) },
  x5: { e: w => w[0] * 5 },
  plus1: { e: (w, o) => plainOf(w, o) + 1 },
  ten: { e: () => 10 },
  right: { e: w => w[w.length - 1] },
};

// 左から2つずつ計算する。先頭の2つ(「同じ数字3つ」は3つ)が条件に当てはまれば効果、なければふつうに計算。
// 途中の答えにも前提をもう一度当てはめる。前提が2個あるときは上が優先。ops は数の間の演算子('+×' など。省略は全部 +)
function calc(nums, rules, ops) {
  let a = nums.slice(), o = opsOf(ops, nums.length - 1); const fired = [], steps = [];
  while (a.length > 1) {
    let done = false, w2 = null, o2 = null, w3 = null, o3 = null;
    for (let i = 0; i < rules.length && !done; i++) {
      const c = WORDS[rules[i][0]], n = c.n || 2;
      if (a.length < n) continue;
      let w, wo; if (n === 2) { if (!w2) { w2 = [a[0], a[1]]; o2 = [o[0]]; } w = w2; wo = o2; } else { if (!w3) { w3 = a.slice(0, n); o3 = o.slice(0, n - 1); } w = w3; wo = o3; }
      if (c.c(w, wo)) {
        a = [WORDS[rules[i][1]].e(w, wo)].concat(a.slice(n)); o = o.slice(n - 1); fired.push(i); steps.push({ a: a.slice(), o: o.slice(), by: i }); done = true;
      }
    }
    if (!done) { a = [OPS[o[0]](a[0], a[1])].concat(a.slice(2)); o = o.slice(1); fired.push(-1); steps.push({ a: a.slice(), o: o.slice(), by: -1 }); }
    if (a[0] > 999) return { v: Infinity, fired, steps };
    if (a[0] < 0) return { v: NaN, fired, steps };                                            // マイナスは出さない
  }
  return { v: a[0], fired, steps };
}
const plainV = (e, os) => { let v = e[0]; for (let i = 1; i < e.length; i++) { v = OPS[(os && os[i - 1]) || '+'](v, e[i]); if (v > 999) return Infinity; if (v < 0) return NaN; } return v; };
// 式の文字列(表示・重複の判定用)
const eqStr = (nums, ops) => nums.map((x, i) => (i ? opsOf(ops, nums.length - 1)[i - 1] : '') + x).join('');

function rngFrom(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let s = h >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const ri = (r, n) => Math.floor(r() * n);
const pick = (r, a) => a[ri(r, a.length)];
const shuffle = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(r, i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// 使ってはいけない組: 何も変えない前提、意味が同じになる前提
const NOOP = {};
function badRule(c, e) {
  const k = c + '>' + e; if (k in NOOP) return NOOP[k];
  let bad = (c === 'times' && e === 'mul') || ((c === 'same' || c === 'same3' || c === 'big') && e === 'big') || (c === 'same3' && (e === 'right' || e === 'same')) || (c === 'same' && e === 'right');
  if (!bad) {
    const n = WORDS[c].n || 2; let changes = false;
    for (const o of n === 3 ? ['++', '××'] : ['+', '×', '−']) {
      const rec = w => { if (changes) return; if (w.length === n) { if (WORDS[c].c(w, o) && WORDS[e].e(w, o) !== plainOf(w, o)) changes = true; return; } for (let d = 0; d < 10; d++) rec(w.concat([d])); };
      rec([]);
    }
    bad = !changes;
  }
  return (NOOP[k] = bad);
}
// 条件ごとの、式の長さの上限。「4/0が入った」は2つの足し算だけ(途中の答えの 14 や 10 で読み方が割れるため)。
const lenCap = conds => conds.some(c => c === '4' || c === '0') ? 2 : 3;

const C1 = ['same', 'any', 'even', 'odd'], E1 = ['4', '0', 'dbl', 'same', 'plus1'];
const C2 = C1.concat(['big', '4']), E2 = E1.concat(['mul', 'big']);
const C3 = C2.concat(['dbl']), E3 = E2.concat(['x5', 'even', 'odd']);
const C4 = C3.concat(['0', 'times']), C5 = C4.concat(['same3', 'add']), C6 = C5.concat(['near', 'minus']), C8 = C6.concat(['sum10']);
const E7 = E3.concat(['ten']), E9 = E7.concat(['right']);
// types: 章の中での型の並び。hand: 手札の枚数。tricky: 式1本では決まらない問題だけにする。nozero: 0を出さない。
const CH = [null,
  { types: ['fill'], len: [2, 2], eqs: 2, hand: 4, conds: C1, effs: E1, nozero: true },
  { types: ['fill'], len: [2, 2], eqs: 3, hand: 4, conds: C2, effs: E2, nozero: true, tricky: true },
  { types: ['fill'], len: [2, 2], eqs: 3, hand: 5, conds: C3, effs: E3, nozero: true, tricky: true, ops: '+×' },
  { types: ['calc', 'fill', 'fill'], len: [2, 2], eqs: 3, hand: 5, nch: 4, conds: C4, effs: E3, tricky: true, nrules: 1, clen: 2, ops: '+×' },
  { types: ['calc', 'fill'], len: [2, 3], eqs: 3, hand: 5, nch: 4, conds: C5, effs: E3, tricky: true, nrules: 1, clen: 3, ops: '+×−' },
  { types: ['fill', 'calc'], len: [2, 3], eqs: 3, hand: 6, nch: 4, conds: C6, effs: E3, tricky: true, nrules: 2, clen: 3, ops: '+×−' },
  { types: ['fill', 'fill', 'calc'], len: [2, 3], eqs: 3, hand: 6, nch: 4, conds: C6, effs: E7, tricky: true, nrules: 2, clen: 3, ops: '+×−' },
  { types: ['pick', 'fill', 'calc'], len: [2, 3], eqs: 3, hand: 6, nch: 4, conds: C8, effs: E7, tricky: true, nrules: 2, clen: 3, ops: '+×−' },
  { types: ['fill', 'pick', 'calc'], len: [3, 3], eqs: 4, inter: true, hand: 6, nch: 4, conds: C8, effs: E9, tricky: true, nrules: 2, clen: 3, ops: '+×' },
  { types: ['fill', 'pick', 'fill', 'calc'], len: [3, 3], eqs: 4, inter: true, hand: 6, nch: 4, conds: C8, effs: E9, tricky: true, nrules: 2, clen: 4, ops: '+×' },
];
const DAILY = { types: ['fill'], len: [2, 2], eqs: 3, hand: 5, conds: C3.concat(['near', 'times']), effs: E7, nozero: true, tricky: true, ops: '+×' };

// 正解の前提 R が効く式(aff)と、効かない式(pla)を集める
function makeEqs(r, R, cfg, k, cap) {
  const n = WORDS[R[0]].n || 2, aff = [], pla = [], seen = new Set(), OP = cfg.ops || '+';
  const lo = Math.min(cfg.len[0], cap), hi = Math.min(cfg.len[1], cap), d0 = cfg.nozero ? 1 : 0;
  const np = R[0] === 'any' ? 0 : k >= 4 ? 1 + ri(r, 2) : k >= 3 ? 1 : 0, na = k - np;
  for (let t = 0; t < 2000 && (aff.length < na + 2 || pla.length < np + 1); t++) {
    if (t === 400 && aff.length === 0) return null;                                           // 効く式が見つからない前提は早めにあきらめる
    let len = lo + ri(r, hi - lo + 1); if (len < n) len = n;
    const e = new Array(len); for (let i = 0; i < len; i++) e[i] = d0 + ri(r, 10 - d0);
    // 演算子: ひき算は2つの式で、左が大きいときだけ。かけ算は数を小さめに
    const OPA = OP.split(''); let o = new Array(len - 1); for (let i = 0; i < len - 1; i++) o[i] = pick(r, OPA);
    if (o.includes('−') && (len > 2 || e[0] < e[1])) o = o.map(x => (x === '−' ? '+' : x));
    if (n === 3) o = o.map(() => o[0] === '×' ? '×' : '+');                                     // 3つならぶ条件は同じ演算子どうし
    const os = o.join('') === '+'.repeat(len - 1) ? '' : o.join('');
    const key = (len === 2 && o[0] !== '−') ? [e.slice().sort().join(','), o[0]].join(o[0]) : eqStr(e, os);
    if (seen.has(key)) continue;
    const plain = plainV(e, os);
    if (seen.has(key) || plain === 0 || !(plain >= 0)) continue;
    const res = calc(e, [R], os); if (!(res.v <= 99 && res.v >= 0)) continue;
    const hit = res.fired.some(f => f >= 0), q = os ? [e, res.v, os] : [e, res.v];
    if (hit && res.v !== plain) { if (aff.length < na + 2) { aff.push(q); seen.add(key); } }
    else if (!hit && pla.length < np + 1) { pla.push(q); seen.add(key); }
  }
  if (aff.length < na || pla.length < np) return null;
  const eqs = aff.slice(0, na).concat(pla.slice(0, np));
  if (eqs.filter(q => q[1] === 0).length > 1) return null;                  // 答えが0の式ばかりにしない
  return [eqs[0]].concat(shuffle(r, eqs.slice(1)));
}
// 先頭の組だけに前提を使い、あとは普通に足すと合わない式 = 途中の答えを読まないと解けない式
const interEq = (e, v, R, os) => { if (e.length < 3) return false; const w = WORDS[R[0]], n0 = w.n || 2, a = e.slice(0, n0), o = opsOf(os, e.length - 1); const first = w.c(a, o.slice(0, n0 - 1)) ? WORDS[R[1]].e(a, o.slice(0, n0 - 1)) : plainOf(a, o); return plainOf([first].concat(e.slice(n0)), o.slice(n0 - 1)) !== v; };
const passes = (eqs, rules) => eqs.every(([e, v, o]) => calc(e, rules, o).v === v);
const passCount = (eqs, rules) => eqs.filter(([e, v, o]) => calc(e, rules, o).v === v).length;
const firesOn = (c, eqs) => eqs.some(([e, , o]) => calc(e, [[c, 'ten']], o).fired.some(f => f >= 0));
const placements = hand => { const out = []; for (const c of hand) for (const e of hand) if (c[0] === 'c' && e[0] === 'e') out.push([c.slice(2), e.slice(2)]); return out; };

// カードを入れる型。手札は 'c:same'(条件) / 'e:4'(効果)。
function genFill(r, cfg) {
  for (let t = 0; t < 4000; t++) {
    const R = [pick(r, cfg.conds), pick(r, cfg.effs)]; if (badRule(R[0], R[1])) continue;
    const nc = Math.min(3, Math.max(1, cfg.hand === 3 ? 1 + ri(r, 2) : Math.ceil(cfg.hand / 2) - (cfg.hand % 2 ? ri(r, 2) : 0))), ne = cfg.hand - nc;
    const cs = [R[0]].concat(shuffle(r, cfg.conds.filter(c => c !== R[0])).slice(0, nc - 1));
    const es = [R[1]].concat(shuffle(r, cfg.effs.filter(e => e !== R[1])).slice(0, ne - 1));
    if (cs.length < nc || es.length < ne) continue;
    if (cs.includes('same3') && lenCap(cs) === 2) continue;
    if (lenCap(cs) < cfg.len[0]) continue;
    const eqs = makeEqs(r, R, cfg, cfg.eqs, lenCap(cs)); if (!eqs) continue;
    const maxLen = Math.max(...eqs.map(q => q[0].length));
    if (cs.some(c => (WORDS[c].n || 2) > maxLen || !firesOn(c, eqs))) continue;
    if (cfg.inter && t < 3000 && !eqs.some(([e, v, o]) => interEq(e, v, R, o))) continue;
    if (cfg.varied && new Set(eqs.filter(([e, , o]) => calc(e, [R], o).fired.some(f => f >= 0)).map(q => q[1])).size < 2) continue;   // 効く式の答えが全部同じ数だと簡単すぎる             // 一度も当てはまらない条件カードは出さない
    const pl = []; for (const c of cs) for (const e of es) pl.push([c, e]);
    if (pl.filter(p => passes(eqs, [p])).length !== 1) continue;
    if (cfg.tricky) {
      const per = eqs.map(q => pl.filter(p => passes([q], [p])).length);
      if (per[0] < 2) continue;                                                              // 1本目の式だけでは決まらない
      if (t < 2500 && per.some(x => x < 2)) continue;                                        // どの式も1本だけでは決まらない
    }
    return { t: 'fill', eqs, hand: shuffle(r, cs.map(c => 'c:' + c).concat(es.map(e => 'e:' + e))), ans: R };
  }
  return null;
}
// 完成した前提から選ぶ型
function genPick(r, cfg) {
  for (let t = 0; t < 1500; t++) {
    const R = [pick(r, cfg.conds), pick(r, cfg.effs)]; if (badRule(R[0], R[1])) continue;
    const cap = R[0] === 'same3' ? 3 : lenCap([R[0]]), eqs = makeEqs(r, R, cfg, cfg.eqs, cap); if (!eqs) continue;
    const maxLen = Math.max(...eqs.map(q => q[0].length));
    const ds = [];
    for (const c of cfg.conds) for (const e of cfg.effs) {
      if ((c === R[0] && e === R[1]) || badRule(c, e) || (WORDS[c].n || 2) > maxLen) continue;
      if (maxLen > 2 && (c === '4' || c === '0')) continue;
      if (!firesOn(c, eqs)) continue;
      const pc = passCount(eqs, [[c, e]]); if (pc === eqs.length) continue;
      const first = calc(eqs[0][0], [[c, e]], eqs[0][2]).v === eqs[0][1] ? 3 : 0;
      ds.push({ rule: [c, e], score: pc * 2 + first + r() });
    }
    if (ds.length < cfg.nch - 1) continue;
    ds.sort((a, b) => b.score - a.score);
    if (ds[0].score < 3) continue;
    const choices = shuffle(r, [R].concat(ds.slice(0, cfg.nch - 1).map(d => d.rule)));
    return { t: 'pick', eqs, choices, ans: choices.indexOf(R) };
  }
  return null;
}
// 前提が与えられて、答えを選ぶ型
function genCalc(r, cfg) {
  const len = cfg.clen || 2, OP = (cfg.ops || '+').split('');
  const conds = cfg.conds.filter(c => (len === 2 || (c !== '4' && c !== '0')) && (c !== 'same3' || len === 3));
  for (let t = 0; t < 4000; t++) {
    const rules = [[pick(r, conds), pick(r, cfg.effs)]];
    if (cfg.nrules === 2 && len > 2) { rules.push([pick(r, conds), pick(r, cfg.effs)]); if (rules[1][0] === rules[0][0] || rules[1][1] === rules[0][1] || rules[0][0] === 'any') continue; }
    if (rules.some(x => badRule(x[0], x[1]))) continue;
    if (rules[0][0] === 'any' && ['4', '0', 'ten', 'same', 'right', 'big'].includes(rules[0][1])) continue;
    const e = Array.from({ length: len }, () => ri(r, 10));
    let o = Array.from({ length: len - 1 }, () => pick(r, OP)); if (o.includes('−') && (len > 2 || e[0] < e[1])) o = o.map(x => (x === '−' ? '+' : x));
    if (rules.some(x => x[0] === 'same3')) o = o.map(() => '+');
    const os = o.join('') === '+'.repeat(len - 1) ? '' : o.join(''), plain = calc(e, [], os).v, res = calc(e, rules, os);
    if (!(res.v <= 99 && res.v >= 0) || !(plain >= 0) || res.v === plain) continue;
    if (new Set(res.fired.filter(f => f >= 0)).size < rules.length) continue;               // 前提は全部どこかで使われる
    const alt = rules.flatMap((x, i) => (CONFUSE[x[1]] || []).filter(y => !badRule(x[0], y)).map(y => calc(e, rules.map((z, j) => j === i ? [z[0], y] : z), os).v));
    const once = (() => { const s0 = calc(e.slice(0, 2), rules, o[0]).v; return len > 2 ? calc([s0].concat(e.slice(2)), [], o.slice(1).join('')).v : NaN; })();   // 先頭だけ前提を使った答え
    const cand = [plain, calc(e, [rules[0]], os).v, rules[1] ? calc(e, [rules[1]], os).v : NaN, once].concat(shuffle(r, alt), [res.v + 1, res.v - 1, res.v + 2, plain + 1, res.v + 10]);
    const opts = [res.v];
    for (const c of cand) if (c >= 0 && c <= 99 && !opts.includes(c) && opts.length < 4) opts.push(c);
    if (opts.length < 4) continue;
    const q = shuffle(r, opts), p = { t: 'calc', rules, eq: e, opts: q, ans: q.indexOf(res.v) };
    if (os) p.ops = os;
    return p;
  }
  return null;
}

// まちがえやすい効果どうし(計算型の誤答に使う)
const CONFUSE = { dbl: ['mul', 'plus1'], mul: ['dbl', 'x5'], plus1: ['even', 'odd', 'dbl'], even: ['odd', 'plus1'], odd: ['even', 'plus1'], same: ['right', 'big'], right: ['same', 'big'], big: ['same', 'right'], x5: ['mul', 'dbl'], '4': ['ten', '0'], '0': ['4'], ten: ['4'] };
const GEN = { pick: genPick, calc: genCalc, fill: genFill };
const genOne = (r, cfg, type) => GEN[type](r, cfg) || genFill(r, Object.assign({}, cfg, { tricky: false })) || genFill(r, CH[2]);
function hardness(p) {
  if (p.t === 'calc') { const res = calc(p.eq, p.rules, p.ops); return res.fired.filter(f => f >= 0).length * 2 + p.rules.length * 3 + p.eq.length; }
  const rules = p.t === 'fill' ? placements(p.hand) : p.choices, R = p.t === 'fill' ? p.ans : p.choices[p.ans];
  return rules.filter(x => passes([p.eqs[0]], [x])).length * 2 + p.eqs.filter(([e, v, o]) => interEq(e, v, R, o)).length * 3 + rules.length * 0.3 + p.eqs.filter(q => q[2]).length * 0.5;
}
// 前提の「意味」: 0〜12の2数(と同じ数3つ)に使ったときの結果の並び。言い方が違っても結果が同じなら同じ前提
const semRules = p => p.t === 'pick' ? [p.choices[p.ans]] : p.t === 'fill' ? [p.ans] : p.rules;
const semKey = p => { const R = semRules(p), out = []; for (let a = 0; a <= 12; a++) { for (let b = 0; b <= 12; b++) for (const o of ['', '×', '−']) out.push(calc([a, b], R, o).v); out.push(calc([a, a, a], R).v); } return out.join(','); };
const eqKey = p => (p.eqs ? p.eqs.map(q => eqStr(q[0], q[2])) : [eqStr(p.eq, p.ops)]).join('|');
const eqOverlap = (a, b) => { const A = eqKey(a).split('|'); return eqKey(b).split('|').some(x => A.includes(x)); };
const answerKey = p => p.t === 'pick' ? p.choices[p.ans].join('>') : p.t === 'fill' ? p.ans.join('>') : p.rules.map(x => x.join('>')).join('|');

// 固定の導入問題
const FIXED = {
  1: { t: 'fill', eqs: [[[1, 1], 4], [[2, 2], 4]], hand: ['c:same', 'e:4'], ans: ['same', '4'] },
  2: { t: 'fill', eqs: [[[2, 2], 8], [[1, 3], 4]], hand: ['c:any', 'c:same', 'e:dbl'], ans: ['same', 'dbl'] },
  3: { t: 'fill', eqs: [[[3, 3], 9], [[4, 4], 16]], hand: ['e:mul', 'c:same', 'e:dbl'], ans: ['same', 'mul'] },
  121: { t: 'calc', rules: [['same', '4']], eq: [1, 1, 4], opts: [6, 4, 8, 5], ans: 1 },
  122: { t: 'calc', rules: [['any', 'plus1']], eq: [1, 2, 3], opts: [7, 6, 8, 9], ans: 2 },
  // 最終問題: 4本とも「片方が2倍」は途中の答えの中にしか出てこない(5+3+4 → 8+4 → 13)
  300: { t: 'fill', eqs: [[[5, 3, 4], 13], [[8, 8, 8], 25], [[5, 9, 7], 22], [[8, 2, 5], 16]], hand: ['c:even', 'e:odd', 'c:dbl', 'e:plus1', 'c:sum10', 'e:even'], ans: ['dbl', 'plus1'] },
};
const chapterCache = {};
// 飽きさせないための偏り止め。章の中と、前の章までの全体で数える
const ruleList = p => (p.t === 'fill' ? [p.ans] : p.t === 'pick' ? [p.choices[p.ans]] : p.rules);
const eqList = p => (p.eqs ? p.eqs.map(q => eqStr(q[0], q[2])) : [eqStr(p.eq, p.ops)]);
const usedEqMemo = {};
function usedEqs(ch) {                                                                        // 前の章までに出た式の回数
  if (usedEqMemo[ch]) return usedEqMemo[ch];
  const m = ch > 1 ? Object.assign({}, usedEqs(ch - 1)) : {};
  if (ch > 1) for (const q of chapter(ch - 1)) for (const e of eqList(q)) m[e] = (m[e] || 0) + 1;
  return (usedEqMemo[ch] = m);
}
function boring(p, out, ch) {
  const fx = []; for (let n = ch * 30 - 29; n <= ch * 30; n++) if (FIXED[n]) fx.push(FIXED[n]);   // 固定の導入問題も数える
  const all = fx.concat(out), R = ruleList(p), cnt = f => all.filter(f).length, used = usedEqs(ch);
  // 「足すと4になる」は看板だが、続くと飽きる。答えは章に2回まで(1章は3回)、手札のおとりは章に3回まで
  if (R.some(r => r[1] === '4') && cnt(q => ruleList(q).some(r => r[1] === '4')) >= (ch === 1 ? 3 : 2)) return true;
  if (p.hand && p.hand.includes('e:4') && !R.some(r => r[1] === '4') && cnt(q => q.hand && q.hand.includes('e:4') && !ruleList(q).some(r => r[1] === '4')) >= 3) return true;
  // 同じ条件が答えになるのは章に5回まで、同じ効果は4回まで
  for (const r of R) { if (cnt(q => ruleList(q).some(x => x[0] === r[0])) >= 5) return true; if (cnt(q => ruleList(q).some(x => x[1] === r[1])) >= 4) return true; }
  // 「= 4」の式は章に6本まで
  const fours = q => (q.eqs ? q.eqs.filter(e => e[1] === 4).length : 0);
  if (fours(p) && all.reduce((s, q) => s + fours(q), 0) + fours(p) > 6) return true;
  // 同じ式は全体で2回まで(同じ数字どうしの式は数が限られるので3回まで)。章の中では1回
  for (const e of eqList(p)) { const n = e.split(/[+×−]/), dbl = n.every(x => x === n[0]); if ((used[e] || 0) >= (dbl ? 3 : 2)) return true; if (out.some(q => eqList(q).includes(e))) return true; }
  return false;
}
function chapter(ch) {
  if (chapterCache[ch]) return chapterCache[ch];
  const base = CH[ch], r = rngFrom('chapter-v2-' + ch), out = [], prevTail = ch > 1 ? Array.from({ length: 5 }, (_, k) => { const n = (ch - 1) * 30 - 4 + k; return FIXED[n] || chapter(ch - 1)[(n - 1) % 30]; }) : [];
  for (let i = 0; i < 30; i++) {
    const cfg = ch === 1 && i < 10 ? Object.assign({}, base, { hand: 3 }) : ch === 2 && i < 8 ? Object.assign({}, base, { tricky: false }) : base;   // 2章の前半は1章からの橋渡し
    const type = cfg.types[i % cfg.types.length];
    let p = null;
    for (let t = 0; t < 400; t++) {
      p = genOne(r, cfg, type); const k = answerKey(p);
      const s = semKey(p);
      if (t < 360 && boring(p, out, ch)) { if (t === 359) boring.relaxed = (boring.relaxed || 0) + 1; continue; }                                             // 同じ条件・効果・式ばかりにしない(だめなら最後はゆるめる)
      if (prevTail.concat(out).slice(-4).some(q => answerKey(q) === k || semKey(q) === s)) continue;
      if (out.filter(q => semKey(q) === s).length >= 2) continue;                              // 意味が同じ前提も同じ答えとして数える
      if (out.slice(-5).some(q => eqOverlap(q, p))) continue;                                  // 同じ式が近くに出ない
      break;
    }
    out.push(p);
  }
  // 型の並びはそのまま、同じ型の中でやさしい順に並べ替える(章の後ろほど難しく。固定の導入問題の位置は動かさない)
  const base0 = (ch - 1) * 30, fixedAt = i => !!FIXED[base0 + i + 1];
  const res = out.slice();
  for (const type of new Set(out.map(p => p.t))) {
    const idx = []; for (let i = 0; i < 30; i++) if (out[i].t === type && !fixedAt(i)) idx.push(i);
    const sorted = idx.map(i => out[i]).map((p, k) => [hardness(p), k, p]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map(x => x[2]);
    idx.forEach((i, k) => { res[i] = sorted[k]; });
  }
  // 並べ替えで近くに同じ式・同じ意味の答えが来たら、同じ型の後ろの問題と入れ替える(固定の導入問題も比べる相手に入れる)
  const real = i => (fixedAt(i) ? FIXED[base0 + i + 1] : res[i]);
  const prev = prevTail.slice();
  const realAll = (i, p) => Array.from({ length: 30 }, (_, k) => (k === i ? p : real(k)));
  // 近く(5問以内の同じ式・4問以内の同じ意味)と、章の中で同じ意味が3回以上(固定の導入問題も数える)をぶつかりとする
  const clash = (i, p) => {
    const all = realAll(i, p), seq = prev.concat(all), at = prev.length + i, s = semKey(p);
    for (let k = Math.max(0, at - 5); k < Math.min(seq.length, at + 6); k++) if (k !== at && Math.abs(k - at) <= 5 && eqOverlap(seq[k], p)) return true;
    for (let k = Math.max(0, at - 4); k < Math.min(seq.length, at + 5); k++) if (k !== at && semKey(seq[k]) === s) return true;
    return all.filter(q => semKey(q) === s).length > 2;
  };
  const fixR = rngFrom('chapter-fix-v1-' + ch);
  for (let pass = 0; pass < 6; pass++) for (let i = 0; i < 30; i++) {
    if (fixedAt(i) || !clash(i, res[i])) continue;
    let done = false;
    for (let j = 0; j < 30 && !done; j++) {                                  // 同じ型のほかの位置と入れ替えて、両方ぶつからなければ採る
      if (j === i || fixedAt(j) || res[j].t !== res[i].t) continue;
      const a = res[i], b = res[j]; res[i] = b; res[j] = a;
      if (!clash(i, res[i]) && !clash(j, res[j])) done = true; else { res[i] = a; res[j] = b; }
    }
    if (done) continue;
    const cfg = ch === 1 ? Object.assign({}, base, { hand: res[i].hand ? res[i].hand.length : base.hand }) : base;   // だめならその位置だけ作り直す
    for (let t = 0; t < 300; t++) { const p = genOne(fixR, cfg, res[i].t); if (p.t === res[i].t && !clash(i, p) && (t > 240 || !boring(p, res.filter((_, k) => k !== i && !fixedAt(k)), ch))) { res[i] = p; break; } }
  }
  return (chapterCache[ch] = res);
}
// ステージは固めたデータ(stages.js)から出す。無いときだけ生成する(tools/freeze.js が使う)
const STAGES_FROZEN = typeof STAGE_DATA !== 'undefined' ? STAGE_DATA : (typeof require !== 'undefined' && !global.__NO_FROZEN ? (() => { try { return require('./stages.js'); } catch (e) { return null; } })() : null);
const stage = n => (STAGES_FROZEN && STAGES_FROZEN[n - 1]) || FIXED[n] || chapter(Math.ceil(n / 30))[(n - 1) % 30];
function daily(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number), wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const hand = wd === 1 || wd === 2 ? 4 : wd === 3 || wd === 4 ? 5 : 6;
  const cfg = Object.assign({}, DAILY, { hand, varied: true });
  const gen = avoid => { const r = rngFrom('daily-v2-' + dateStr); let p = null; for (let t = 0; t < 20; t++) { p = genOne(r, cfg, 'fill'); if (!avoid.includes(semKey(p))) break; } return p; };
  if (!dailyBase.avoid) return dailyMemo(dailyBase.memo, 'b' + dateStr, () => gen([]));
  return clone(dailyMemo(dailyBase.memo, 'a' + dateStr, () => {
    // 前の6日の答え(素の生成)と、きのう実際に出た答えを避ける(意味で比べる)
    const t0 = Date.UTC(y, m - 1, d), day = k => new Date(t0 - k * 864e5).toISOString().slice(0, 10), avoid = [];
    dailyBase.avoid = false;
    try { for (let k = 1; k <= 6; k++) avoid.push(semKey(daily(day(k)))); } finally { dailyBase.avoid = true; }
    const yb = semKey(daily1(day(1))); if (!avoid.includes(yb)) avoid.push(yb);
    return gen(avoid);
  }));
}
const clone = p => JSON.parse(JSON.stringify(p));
// きのうの「実際の答え」: 前の6日の素の答えだけを避けた生成(1段だけたどる)
function daily1(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number), t0 = Date.UTC(y, m - 1, d), avoid = [];
  dailyBase.avoid = false;
  try { for (let k = 1; k <= 6; k++) avoid.push(semKey(daily(new Date(t0 - k * 864e5).toISOString().slice(0, 10)))); } finally { dailyBase.avoid = true; }
  const wd = new Date(t0).getUTCDay(), hand = wd === 1 || wd === 2 ? 4 : wd === 3 || wd === 4 ? 5 : 6, cfg = Object.assign({}, DAILY, { hand, varied: true });
  const r = rngFrom('daily-v2-' + dateStr); let p = null; for (let t = 0; t < 20; t++) { p = genOne(r, cfg, 'fill'); if (!avoid.includes(semKey(p))) break; } return p;
}
const dailyBase = { avoid: true, memo: new Map() };
const dailyMemo = (M, k, f) => { if (!M.has(k)) { if (M.size > 200) M.clear(); M.set(k, f()); } return M.get(k); };
function endless(k, cap = 10, avoid = []) {
  const r = rngFrom('endless-' + Date.now() + '-' + Math.random()), cfg = CH[Math.max(2, Math.min(10, cap, 2 + Math.floor(k / 3)))];
  let p = null; for (let t = 0; t < 30; t++) { p = genOne(r, cfg, pick(r, cfg.types)); if (!avoid.includes(answerKey(p))) break; }
  return p;
}

// 今月の30問(2026-12 追加): 年月と番号だけで決まる。だれの端末でも同じ問題。出荷後は中身を変えない(種 month-v1-)
// 1〜30番: 5〜10章の難しさを、少しずつ上げながら出す。31〜70番: 前提パスの「毎週10問」(4週分、7〜10章の難しさ)。前の6問と同じ答え・同じ式は避ける
const monthMemo = new Map();
function monthly(ym, i) {
  if (!monthMemo.has(ym)) { if (monthMemo.size > 6) monthMemo.clear(); monthMemo.set(ym, []); }
  const L = monthMemo.get(ym);
  while (L.length <= i) {
    const k = L.length, r = rngFrom('month-v1-' + ym + '-' + k), cfg = CH[k < 30 ? 5 + Math.floor(k / 5) : 7 + Math.floor(((k - 30) % 10) / 3)], prev = L.slice(-6), keys = prev.map(semKey); let p = null;
    for (let t = 0; t < 30; t++) { p = genOne(r, cfg, pick(r, cfg.types)); if (!keys.includes(semKey(p)) && !prev.some(q => eqOverlap(q, p))) break; }
    L.push(p);
  }
  return clone(L[i]);
}

if (typeof module !== 'undefined') module.exports = { WORDS, calc, passes, placements, stage, daily, endless, monthly, CH, sum, badRule, interEq, hardness, answerKey, FIXED, semKey, eqOverlap, eqStr, plainOf, OPS };
