// App Store Connect を、ログイン済みの Chrome(localhost:9222)の中から操作する道具。パスワードや鍵は扱わない。
import { chromium } from '/Users/murakami/.local/playwright/node_modules/playwright/index.mjs';
export const APP = '6840276053';
export async function connect() {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222', { timeout: 60000 }), c = b.contexts()[0];
  let p = c.pages().find(x => /appstoreconnect\.apple\.com\/apps/.test(x.url()));
  if (!p) { p = await c.newPage(); await p.goto(`https://appstoreconnect.apple.com/apps/${APP}/distribution/info`, { waitUntil: 'domcontentloaded', timeout: 90000 }); await p.waitForTimeout(12000); }
  // path は 'v1/...' か 'v2/...'。失敗したら内容つきで止める(ok404 なら null)
  const call = async (method, path, body) => {
    for (let t = 0; t < 4; t++) {
      const r = await p.evaluate(async ([m, u, b]) => { try { const x = await fetch('/iris/' + u, { method: m, headers: { 'Content-Type': 'application/json', 'X-CSRF-ITC': '[asc-ui]' }, body: b ? JSON.stringify(b) : undefined }); return { s: x.status, t: await x.text() }; } catch (e) { return { s: 0, t: String(e) }; } }, [method, path, body]);
      if (r.s === 429 || r.s >= 500 || r.s === 0) { await p.waitForTimeout(6000); continue; }
      if (r.s >= 400) throw Object.assign(new Error(`${method} ${path} → ${r.s} ${r.t.replace(/\s+/g, ' ').slice(0, 900)}`), { status: r.s });
      return r.t ? JSON.parse(r.t) : null;
    }
    throw new Error(`${method} ${path} が何度も失敗`);
  };
  const all = async path => { const out = []; let u = path; while (u) { const j = await call('GET', u); out.push(...j.data); const nx = j.links && j.links.next; u = nx ? nx.split('/iris/')[1] : null; } return out; };
  return { p, call, all };
}
export const LOC = { ja: 'ja', en: 'en-US', 'zh-Hans': 'zh-Hans', 'zh-Hant': 'zh-Hant', ko: 'ko', es: 'es-MX', pt: 'pt-BR' };
