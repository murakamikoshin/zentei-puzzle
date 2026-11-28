// App Store Connect のバージョン情報(1.0)に docs/store_text.json を流し込む。審査の連絡先は /private/tmp/claude-501/zentei_contact.json(リポジトリには入れない)。
// 使い方: Chrome をデバッグ接続(localhost:9222)で起動し ASC にログイン → node tools/asc_fill_version.mjs [check]
import { chromium } from '/Users/murakami/.local/playwright/node_modules/playwright/index.mjs';
import fs from 'fs';
const S = JSON.parse(fs.readFileSync(new URL('../docs/store_text.json', import.meta.url), 'utf8'));
const contact = fs.existsSync('/private/tmp/claude-501/zentei_contact.json') ? JSON.parse(fs.readFileSync('/private/tmp/claude-501/zentei_contact.json', 'utf8')) : null;
const LABEL = { ja: '日本語', en: '英語（アメリカ）', 'zh-Hans': '中国語（簡体字）', 'zh-Hant': '中国語（繁体字）', ko: '韓国語', es: 'スペイン語（メキシコ）', pt: 'ポルトガル語（ブラジル）' };
const NOTES = `This is a logic puzzle game. No login or account is required. The app has no servers; progress is stored on the device.

- On first launch, the App Tracking Transparency prompt is shown (for Google AdMob). Everything works whether you allow or deny it.
- Ads: rewarded videos are optional (3 more hints / continue Endless once / repair yesterday's daily streak). Interstitial ads are shown only when tapping "Next" after a puzzle, starting from the 11th cleared puzzle (at most once every 5 clears), never during play.
- In-app purchases (submitted with this version):
  1) "No Ads + Unlimited Hints" (non-consumable): Home > Settings (bottom right) > Buy. "Restore Purchases" is next to it.
  2) "10 Hints" (consumable): start a puzzle, tap "Hint" until the 5 starting hints are used, then tap "Hint" again; the sheet offers "10 hints".
- The privacy policy and contact pages are linked in Settings.

ロジックパズルです。ログインは不要です。初回起動時に ATT の確認を出します（許可しなくても全機能で遊べます）。購入は 設定 → 購入する（広告なし＋ヒント使い放題）と、ヒントが0のときのシート（ヒント10個）です。`;
const mode = process.argv[2] || 'fill';
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const p = b.contexts()[0].pages().find(x => x.url().includes('appstoreconnect.apple.com')) || await b.contexts()[0].newPage();
await p.setViewportSize({ width: 1440, height: 1800 });
const PAGE = 'https://appstoreconnect.apple.com/apps/6840276053/distribution/ios/version/inflight';
const ready = async () => { for (let i = 0; i < 15; i++) { if (await p.locator('#description').count()) return; await p.waitForTimeout(4000); } };
await p.goto(PAGE); await ready(); await p.waitForTimeout(3000);
const ALL = Object.values(LABEL);
const cur = async () => { for (const l of ALL) if (await p.getByRole('button', { name: l, exact: true }).count()) return l; return null; };
async function switchTo(lang) {
  const want = LABEL[lang], c = await cur(); if (c === want) return;
  await p.getByRole('button', { name: c, exact: true }).first().click(); await p.waitForTimeout(1200);
  await p.locator('li, [role=menuitem], [role=option]').filter({ hasText: new RegExp('^' + want.replace(/[（）]/g, '.') + '$') }).first().click(); await p.waitForTimeout(6000); await ready();
}
async function save() {
  const sv = p.locator('button').filter({ hasText: /^\s*保存(済み)?\s*$/ }).first();
  if (await sv.count() && (await sv.innerText()).trim() === '保存') { await sv.click({ force: true }); await p.waitForTimeout(7000); }
  const t = await p.innerText('body'); const i = t.indexOf('エラーがあります'); return i >= 0 ? t.slice(i, i + 300).replace(/\n+/g, ' ') : '';
}
const setv = async (sel, v) => { const el = p.locator(sel); if ((await el.inputValue()) !== v) await el.fill(v); };
const results = [];
for (const lang of Object.keys(LABEL)) {
  await switchTo(lang); const L = S[lang];
  if (mode === 'fill') {
    await setv('#promotionalText', L.promotionalText); await setv('#description', L.description); await setv('#keywords', L.keywords);
    await setv('#supportUrl', S.common.supportUrl); await setv('#marketingUrl', S.common.marketingUrl);
    if (lang === 'ja') {
      await setv('#copyright', S.common.copyright);
      if (contact) for (const [k, v] of Object.entries(contact)) await setv('#' + k, v);
      await setv('#notes', NOTES);
      await p.locator('#AFTER_APPROVAL').check({ force: true });
    }
    const err = await save(); console.log('saved', lang, err ? '!! ' + err : '');
  } else {
    const g = async s => p.locator(s).inputValue();
    const ok = (await g('#promotionalText')) === L.promotionalText && (await g('#description')) === L.description && (await g('#keywords')) === L.keywords && (await g('#supportUrl')) === S.common.supportUrl && (await g('#marketingUrl')) === S.common.marketingUrl;
    let extra = '';
    if (lang === 'ja') extra = ` copyright=${(await g('#copyright')) === S.common.copyright} notes=${(await g('#notes')) === NOTES} contact=${contact ? (await Promise.all(Object.entries(contact).map(async ([k, v]) => (await g('#' + k)) === v))).every(Boolean) : 'n/a'} autoRelease=${await p.locator('#AFTER_APPROVAL').isChecked()}`;
    console.log(lang, ok ? 'OK' : 'NG', extra);
  }
}
process.exit(0);
