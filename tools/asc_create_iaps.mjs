// App Store Connect に、App内課金の2商品(買い切り・ヒント10個)を作る。弾幕メーカーの tools/asc_create_iaps.mjs がもと。
// 使い方: Chrome をデバッグ接続(localhost:9222)で起動し、App Store Connect にログインしておく。
//   node tools/asc_create_iaps.mjs <画像フォルダ(iap_premium.png・iap_hints.png)> [premium|hints10]
// 何度流しても、できている部分は飛ばす。
import { chromium } from '/Users/murakami/.local/playwright/node_modules/playwright/index.mjs';
import fs from 'fs';

const APP = '6840276053';
const LIST = `https://appstoreconnect.apple.com/apps/${APP}/distribution/iaps`;
const [shotDir, only] = process.argv.slice(2);
const L = { ja: '日本語', en: '英語（アメリカ）', 'zh-Hans': '中国語（簡体字）', 'zh-Hant': '中国語（繁体字）', ko: '韓国語', es: 'スペイン語（メキシコ）', pt: 'ポルトガル語（ブラジル）' };
const products = [
  { id: 'premium', pid: 'com.koshin.zentei.premium', type: '非消耗型', yen: 480, ref: 'No Ads + Unlimited Hints', shot: 'iap_premium.png',
    loc: { ja: ['広告なし＋ヒント使い放題', '広告を消して、ヒントを何回でも使えるようにします。'], en: ['No Ads + Unlimited Hints', 'Removes ads and lets you use hints without limit.'],
      'zh-Hans': ['去广告＋无限提示', '去除广告，提示可以无限次使用。'], 'zh-Hant': ['移除廣告＋無限提示', '移除廣告，提示可以無限次使用。'],
      ko: ['광고 제거 + 힌트 무제한', '광고를 없애고 힌트를 무제한으로 쓸 수 있어요.'], es: ['Sin anuncios + pistas sin fin', 'Quita los anuncios y usa pistas sin límite.'],
      pt: ['Sem anúncios + dicas sem fim', 'Remove os anúncios e libera dicas sem limite.'] },
    notes: 'One-time (non-consumable) purchase. To test: on the home screen tap "Settings" (bottom right), then tap "Buy" under "No Ads + Unlimited Hints". After purchase, ads are no longer shown and the hint counter (top right of a puzzle) shows "∞". "Restore Purchases" is next to the Buy button in Settings. The same purchase is also offered in the sheet that appears when you run out of hints. No account is required.' },
  { id: 'hints10', pid: 'com.koshin.zentei.hints10', type: '消耗型', yen: 160, ref: '10 Hints', shot: 'iap_hints.png',
    loc: { ja: ['ヒント10個', 'ヒントを10個ふやします。'], en: ['10 Hints', 'Adds 10 hints.'], 'zh-Hans': ['提示10个', '增加10个提示。'], 'zh-Hant': ['提示10個', '增加10個提示。'],
      ko: ['힌트 10개', '힌트를 10개 늘려요.'], es: ['10 pistas', 'Añade 10 pistas.'], pt: ['10 dicas', 'Adiciona 10 dicas.'] },
    notes: 'Consumable purchase that adds 10 hints. To test: start a puzzle from the home screen ("Start" / "Continue") and tap "Hint" (top right) until the hint count reaches 0 (you start with 5 hints). Tap "Hint" again: a sheet appears with "10 hints". Buy it and the hint count increases by 10. (Purchasing "No Ads + Unlimited Hints" makes hints unlimited, so test this item first.) No account is required.' },
];

const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const p = await b.contexts()[0].newPage();
await p.setViewportSize({ width: 1440, height: 1800 });
const sleep = (ms) => p.waitForTimeout(ms);
const body = async () => (await p.innerText('body')).replace(/\n+/g, ' | ');
const IDS_FILE = '/private/tmp/claude-501/zentei_iap_ids.json';
const ids = fs.existsSync(IDS_FILE) ? JSON.parse(fs.readFileSync(IDS_FILE, 'utf8')) : {};

async function waitFor(text, url) {
  for (let r = 0; r < 4; r++) {
    for (let i = 0; i < 12; i++) { if ((await body().catch(() => '')).includes(text)) return; await sleep(5000); }
    await p.goto(url, { waitUntil: 'domcontentloaded' });
  }
  throw new Error(`page never showed "${text}"`);
}
async function openProduct(prod) {
  if (ids[prod.id]) { const url = `${LIST}/${ids[prod.id]}`; await p.goto(url, { waitUntil: 'domcontentloaded' }); await waitFor('審査に関する情報', url); await sleep(4000); return; }
  await p.goto(LIST, { waitUntil: 'domcontentloaded' });
  await waitFor('アプリ内購入', LIST); await sleep(3000);
  const t = await body();
  if (t.includes(prod.pid)) { await p.getByText(prod.ref, { exact: true }).first().click(); await p.waitForURL(/iaps\/\d+/, { timeout: 30000 }); }
  else {
    const create = p.getByLabel('アプリ内購入の作成');
    if (await create.count()) await create.click(); else await p.getByRole('button', { name: '作成', exact: true }).first().click();
    await sleep(1500);
    await p.selectOption('#inAppPurchaseType', { label: prod.type });
    await p.fill('#name', prod.ref);
    await p.fill('#productId', prod.pid);
    await p.getByRole('button', { name: '作成', exact: true }).last().click();
    await p.waitForURL(/iaps\/\d+/, { timeout: 30000 });
  }
  ids[prod.id] = p.url().split('/').pop(); fs.writeFileSync(IDS_FILE, JSON.stringify(ids, null, 1));
  await waitFor('審査に関する情報', p.url()); await sleep(4000);
}
async function setAvailability() {
  if (/\d+個が選択/.test(await body())) return;
  const btn = p.getByRole('button', { name: '配信状況の設定' }); if (!(await btn.count())) return;
  await btn.click(); await sleep(2500);
  await p.getByLabel('中国本土').uncheck().catch(() => {});
  await p.getByRole('button', { name: '完了', exact: true }).click(); await sleep(3000);
}
async function setPrice(yen) {
  if (!(await p.getByRole('button', { name: '価格を追加' }).count())) return;
  await p.getByRole('button', { name: '価格を追加' }).click(); await sleep(2500);
  // 基準の国を日本(JPY)に(HANDOFF §3: 日本を基準国にして決める)
  const base = p.getByText(/^[^\s]+（[A-Z]{3}）$/).first();
  if (!(await base.innerText()).startsWith('日本')) {
    await base.click(); await sleep(1200);
    await p.getByPlaceholder('検索').last().fill('日本'); await sleep(1000);
    await p.getByText('日本（JPY）', { exact: true }).last().click(); await sleep(2000);
  }
  await p.getByText('選択する', { exact: true }).click(); await sleep(1000);
  await p.getByPlaceholder('検索').last().fill(String(yen)); await sleep(1200);
  const label = `￥${yen.toLocaleString('en-US')}.00`;
  if (!(await p.getByText(label, { exact: true }).count())) { await p.getByText('他の価格を確認', { exact: true }).last().click(); await sleep(3000); }   // よく使う値段の一覧に無いとき
  await p.getByText(label, { exact: true }).first().click(); await sleep(1000);
  await p.getByRole('button', { name: '次へ' }).click(); await sleep(3000);
  await p.getByRole('button', { name: '次へ' }).click(); await sleep(3000);
  await p.getByRole('button', { name: '確認', exact: true }).click(); await sleep(4000);
}
async function addLocalization(localeLabel, name, desc) {
  const hasAny = (await body()).includes('表示名と説明') && (await p.locator('xpath=//*[normalize-space(text())="表示名と説明"]/following::button[1]').count());
  const first = p.getByRole('button', { name: '追加', exact: true });
  if (!(await body()).match(/(日本語|英語|中国語|韓国語|スペイン語|ポルトガル語)[^|]* \| \t \| /) && (await first.count())) await first.first().click();
  else await p.locator('xpath=//*[normalize-space(text())="表示名と説明"]/following::button[1]').first().click();
  await sleep(2000);
  await p.selectOption('select[name=locale]', { label: localeLabel });
  await p.locator('input[name=name]').last().fill(name);
  await p.locator('input[name=description]').fill(desc);
  for (let attempt = 0; attempt < 4; attempt++) {
    await p.getByRole('button', { name: '保存', exact: true }).last().click(); await sleep(6000);
    if (!(await p.locator('select[name=locale]').count())) return;
    await sleep(20000);
  }
  throw new Error('localization save kept failing: ' + localeLabel);
}
async function setReviewInfo(prod) {
  const input = p.locator('input[id^="iap_review_info"]');
  if (await input.count()) { await input.setInputFiles(`${shotDir}/${prod.shot}`); await sleep(5000); }
  await p.locator('#iap-or-subscription-review-notes').fill(prod.notes);
  const save = p.getByRole('button', { name: '保存', exact: true }).first();
  if (await save.isEnabled()) { await save.click(); await sleep(6000); }
}

const results = [];
for (const prod of products) {
  if (only && prod.id !== only) continue;
  try {
    await openProduct(prod);
    await setAvailability();
    await setPrice(prod.yen);
    for (const [k, [name, desc]] of Object.entries(prod.loc)) {
      if ((await body()).includes(`${L[k]} | \t | ${name}`)) continue;
      await addLocalization(L[k], name, desc);
    }
    await setReviewInfo(prod);
    const final = await body();
    const miss = Object.entries(prod.loc).filter(([k, [n]]) => !final.includes(`${L[k]} | \t | ${n}`)).map(([k]) => k);
    results.push(`${!miss.length && !final.includes('価格を追加') ? 'OK ' : 'NG '} ${prod.id} ${miss.length ? '足りない言語: ' + miss.join(',') : ''}`);
  } catch (e) {
    console.log('  ' + String(e).split('\n').slice(0, 6).join(' | '));
    await p.screenshot({ path: `/private/tmp/claude-501/zentei_iap_error_${prod.id}.png` }).catch(() => {});
    results.push(`ERR ${prod.id}: ${String(e).split('\n')[0]}`);
  }
  console.log(results[results.length - 1]);
}
await p.close();
console.log('DONE\n' + results.join('\n'));
process.exit(0);
