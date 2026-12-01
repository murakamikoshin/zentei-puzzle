// 1.1 の課金4つを App Store Connect に作る(何度流しても、できている部分は飛ばす)。
//   node tools/asc_create_11_products.mjs <審査用の画像フォルダ(pass.png・ex.png)>
import { connect, APP, LOC } from './asc_lib.mjs';
import fs from 'fs'; import crypto from 'crypto';
const dir = process.argv[2], { p, call, all } = await connect();
const D = { ja: 'EX・毎週の新しい問題・成績グラフ。広告なし', en: 'EX, new weekly puzzles, stats, and no ads', 'zh-Hans': 'EX、每周新题、成绩图表，无广告', 'zh-Hant': 'EX、每週新題、成績圖表，無廣告', ko: 'EX, 매주 새 문제, 성적 그래프, 광고 없음', es: 'EX, retos semanales, datos y sin anuncios', pt: 'EX, desafios semanais, dados e sem anúncios' };
const N = {
  yearly: { ja: '前提パス（1年）', en: 'Rule Pass (1 Year)', 'zh-Hans': '规则通行证（1年）', 'zh-Hant': '規則通行證（1年）', ko: '규칙 패스 (1년)', es: 'Pase de reglas (1 año)', pt: 'Passe de regras (1 ano)' },
  monthly: { ja: '前提パス（1か月）', en: 'Rule Pass (1 Month)', 'zh-Hans': '规则通行证（1个月）', 'zh-Hant': '規則通行證（1個月）', ko: '규칙 패스 (1개월)', es: 'Pase de reglas (1 mes)', pt: 'Passe de regras (1 mês)' },
  lifetime: { ja: 'ずっと使える前提パス', en: 'Rule Pass Forever', 'zh-Hans': '永久规则通行证', 'zh-Hant': '永久規則通行證', ko: '평생 규칙 패스', es: 'Pase de reglas para siempre', pt: 'Passe de regras para sempre' },
  ex: { ja: 'EX 謎解き50問', en: 'EX Puzzles 50', 'zh-Hans': 'EX 解谜50题', 'zh-Hant': 'EX 解謎50題', ko: 'EX 수수께끼 50문제', es: '50 retos EX', pt: '50 enigmas EX' },
};
const DX = { ja: '記号の謎を解く、EX 50問をぜんぶ開きます。', en: 'Unlocks all 50 EX symbol puzzles.', 'zh-Hans': '解锁全部50道EX符号谜题。', 'zh-Hant': '解鎖全部50道EX符號謎題。', ko: '기호 수수께끼 EX 50문제를 모두 엽니다.', es: 'Abre los 50 retos EX de símbolos.', pt: 'Abre os 50 enigmas EX de símbolos.' };
const GROUP = { ja: '前提パス', en: 'Rule Pass', 'zh-Hans': '规则通行证', 'zh-Hant': '規則通行證', ko: '규칙 패스', es: 'Pase de reglas', pt: 'Passe de regras' };
const NOTE_PASS = 'To find it: on the home screen tap "Plans" at the bottom. Rule Pass unlocks: all 50 EX puzzles, the Monthly 30 plus 10 new puzzles every week (puzzles are generated on the device from the date, so new content arrives automatically on the 1st, 8th, 15th and 22nd of every month), every past daily puzzle (Calendar), and detailed stats (Stats). It also removes ads and makes hints unlimited. Terms of Use, Privacy Policy and Restore are on the same screen. No account is required.';
const NOTE_EX = 'To find it: clear 15 stages (or use the Plans screen from the home screen), then tap "EX puzzles" on the home screen. The first 5 are free; "Buy EX 50" at the bottom unlocks all 50. No account is required.';
for (const o of [D, DX, ...Object.values(N)]) for (const [k, v] of Object.entries(o)) if (v.length > (o === D || o === DX ? 45 : 30)) throw new Error(`長い ${k} ${v.length} ${v}`);

// 配信地域は、いまの買い切りと同じにする
const iaps = await all(`v1/apps/${APP}/inAppPurchasesV2?limit=50`), prem = iaps.find(x => x.attributes.productId === 'com.koshin.zentei.premium');
const av = await call('GET', `v2/inAppPurchases/${prem.id}/inAppPurchaseAvailability`), terr = (await all(`v1/inAppPurchaseAvailabilities/${av.data.id}/availableTerritories?limit=200`)).map(x => x.id);
console.log('配信地域', terr.length, terr.includes('CHN') ? '!! 中国本土が入っている' : '中国本土なし', 'availableInNew', av.data.attributes.availableInNewTerritories);
const T = terr.map(id => ({ type: 'territories', id }));

async function upload(kind, parentType, parentId, file) {   // 審査用の画像
  const buf = fs.readFileSync(file), type = kind === 'sub' ? 'subscriptionAppStoreReviewScreenshots' : 'inAppPurchaseAppStoreReviewScreenshots', rel = kind === 'sub' ? 'subscription' : 'inAppPurchaseV2';
  const r = await call('POST', `v1/${type}`, { data: { type, attributes: { fileName: file.split('/').pop(), fileSize: buf.length }, relationships: { [rel]: { data: { type: parentType, id: parentId } } } } });
  for (const op of r.data.attributes.uploadOperations) { const h = {}; for (const x of op.requestHeaders) h[x.name] = x.value; const x = await fetch(op.url, { method: op.method, headers: h, body: buf.subarray(op.offset, op.offset + op.length) }); if (!x.ok) throw new Error('画像 ' + x.status); }
  await call('PATCH', `v1/${type}/${r.data.id}`, { data: { type, id: r.data.id, attributes: { uploaded: true, sourceFileChecksum: crypto.createHash('md5').update(buf).digest('hex') } } });
}

// ---- 買い切り2つ
for (const [key, pid, name, yen, note, img] of [['lifetime', 'com.koshin.zentei.pass.lifetime', 'Rule Pass Lifetime', '2400', NOTE_PASS, 'pass.png'], ['ex', 'com.koshin.zentei.ex1', 'EX 50 Puzzles', '320', NOTE_EX, 'ex.png']]) {
  let it = iaps.find(x => x.attributes.productId === pid);
  if (!it) it = (await call('POST', 'v2/inAppPurchases', { data: { type: 'inAppPurchases', attributes: { name, productId: pid, inAppPurchaseType: 'NON_CONSUMABLE', reviewNote: note, familySharable: false }, relationships: { app: { data: { type: 'apps', id: APP } } } } })).data;
  const id = it.id, have = (await all(`v2/inAppPurchases/${id}/inAppPurchaseLocalizations?limit=50`)).map(x => x.attributes.locale);
  for (const [l, loc] of Object.entries(LOC)) if (!have.includes(loc)) await call('POST', 'v1/inAppPurchaseLocalizations', { data: { type: 'inAppPurchaseLocalizations', attributes: { locale: loc, name: N[key][l], description: (key === 'ex' ? DX : D)[l] }, relationships: { inAppPurchaseV2: { data: { type: 'inAppPurchases', id } } } } });
  let hasAv = null; try { hasAv = await call('GET', `v2/inAppPurchases/${id}/inAppPurchaseAvailability`); } catch (e) { if (e.status !== 404) throw e; }
  if (!hasAv || !hasAv.data) await call('POST', 'v1/inAppPurchaseAvailabilities', { data: { type: 'inAppPurchaseAvailabilities', attributes: { availableInNewTerritories: av.data.attributes.availableInNewTerritories }, relationships: { availableTerritories: { data: T }, inAppPurchase: { data: { type: 'inAppPurchases', id } } } } });
  let sched = null; try { sched = await call('GET', `v2/inAppPurchases/${id}/iapPriceSchedule`); } catch (e) { if (e.status !== 404) throw e; }
  if (!sched || !sched.data || sched.data.attributes.baseTerritoryConfigurationState !== 'MANUALLY_SET') {
    const pts = await all(`v2/inAppPurchases/${id}/pricePoints?filter[territory]=JPN&limit=8000`), pt = pts.find(x => Number(x.attributes.customerPrice) === Number(yen)); if (!pt) throw new Error('値段がない ' + yen);
    await call('POST', 'v1/inAppPurchasePriceSchedules', { data: { type: 'inAppPurchasePriceSchedules', relationships: { inAppPurchase: { data: { type: 'inAppPurchases', id } }, baseTerritory: { data: { type: 'territories', id: 'JPN' } }, manualPrices: { data: [{ type: 'inAppPurchasePrices', id: '${price1}' }] } } }, included: [{ type: 'inAppPurchasePrices', id: '${price1}', attributes: { startDate: null }, relationships: { inAppPurchasePricePoint: { data: { type: 'inAppPurchasePricePoints', id: pt.id } }, inAppPurchaseV2: { data: { type: 'inAppPurchases', id } } } }] });
  }
  let shot = null; try { shot = await call('GET', `v2/inAppPurchases/${id}/appStoreReviewScreenshot`); } catch (e) { if (e.status !== 404) throw e; }
  if (!shot || !shot.data) await upload('iap', 'inAppPurchases', id, `${dir}/${img}`);
  console.log(pid, id, (await call('GET', `v2/inAppPurchases/${id}`)).data.attributes.state);
}
// ---- サブスクリプション
const groups = await all(`v1/apps/${APP}/subscriptionGroups?limit=20`);
let g = groups.find(x => x.attributes.referenceName === 'Rule Pass') || (await call('POST', 'v1/subscriptionGroups', { data: { type: 'subscriptionGroups', attributes: { referenceName: 'Rule Pass' }, relationships: { app: { data: { type: 'apps', id: APP } } } } })).data;
const gl = (await all(`v1/subscriptionGroups/${g.id}/subscriptionGroupLocalizations?limit=50`)).map(x => x.attributes.locale);
for (const [l, loc] of Object.entries(LOC)) if (!gl.includes(loc)) await call('POST', 'v1/subscriptionGroupLocalizations', { data: { type: 'subscriptionGroupLocalizations', attributes: { locale: loc, name: GROUP[l] }, relationships: { subscriptionGroup: { data: { type: 'subscriptionGroups', id: g.id } } } } });
const subs = await all(`v1/subscriptionGroups/${g.id}/subscriptions?limit=20`);
for (const [key, pid, name, period, yen] of [['yearly', 'com.koshin.zentei.pass.yearly', 'Rule Pass Yearly', 'ONE_YEAR', '1800'], ['monthly', 'com.koshin.zentei.pass.monthly', 'Rule Pass Monthly', 'ONE_MONTH', '300']]) {
  let it = subs.find(x => x.attributes.productId === pid);
  if (!it) it = (await call('POST', 'v1/subscriptions', { data: { type: 'subscriptions', attributes: { name, productId: pid, subscriptionPeriod: period, familySharable: false, groupLevel: 1, reviewNote: NOTE_PASS }, relationships: { group: { data: { type: 'subscriptionGroups', id: g.id } } } } })).data;
  const id = it.id, have = (await all(`v1/subscriptions/${id}/subscriptionLocalizations?limit=50`)).map(x => x.attributes.locale);
  for (const [l, loc] of Object.entries(LOC)) if (!have.includes(loc)) await call('POST', 'v1/subscriptionLocalizations', { data: { type: 'subscriptionLocalizations', attributes: { locale: loc, name: N[key][l], description: D[l] }, relationships: { subscription: { data: { type: 'subscriptions', id } } } } });
  let hasAv = null; try { hasAv = await call('GET', `v1/subscriptions/${id}/subscriptionAvailability`); } catch (e) { if (e.status !== 404) throw e; }
  if (!hasAv || !hasAv.data) await call('POST', 'v1/subscriptionAvailabilities', { data: { type: 'subscriptionAvailabilities', attributes: { availableInNewTerritories: av.data.attributes.availableInNewTerritories }, relationships: { availableTerritories: { data: T }, subscription: { data: { type: 'subscriptions', id } } } } });
  const priced = (await all(`v1/subscriptions/${id}/prices?include=territory&limit=200`)).length;
  if (priced < terr.length) {
    const pt = (await all(`v1/subscriptions/${id}/pricePoints?filter[territory]=JPN&limit=8000`)).find(x => Number(x.attributes.customerPrice) === Number(yen)); if (!pt) throw new Error('値段がない ' + yen);
    const eq = [pt, ...await all(`v1/subscriptionPricePoints/${pt.id}/equalizations?include=territory&limit=200`)];
    const tid = x => x.relationships && x.relationships.territory && x.relationships.territory.data ? x.relationships.territory.data.id : 'JPN';
    let n = 0; for (const x of eq) { const t = tid(x); if (!terr.includes(t)) continue; try { await call('POST', 'v1/subscriptionPrices', { data: { type: 'subscriptionPrices', attributes: { startDate: null, preserveCurrentPrice: false }, relationships: { subscription: { data: { type: 'subscriptions', id } }, territory: { data: { type: 'territories', id: t } }, subscriptionPricePoint: { data: { type: 'subscriptionPricePoints', id: x.id } } } } }); n++; } catch (e) { if (e.status !== 409) throw e; } }
    console.log('値段', pid, n);
  }
  if (key === 'yearly') {   // 7日間無料(全地域)
    const offers = (await all(`v1/subscriptions/${id}/introductoryOffers?limit=200`)).length;
    if (!offers) { let n = 0; for (const t of terr) { try { await call('POST', 'v1/subscriptionIntroductoryOffers', { data: { type: 'subscriptionIntroductoryOffers', attributes: { duration: 'ONE_WEEK', numberOfPeriods: 1, offerMode: 'FREE_TRIAL', startDate: null, endDate: null }, relationships: { subscription: { data: { type: 'subscriptions', id } }, territory: { data: { type: 'territories', id: t } } } } }); n++; } catch (e) { if (e.status !== 409) throw e; } } console.log('無料期間', n); }
  }
  let shot = null; try { shot = await call('GET', `v1/subscriptions/${id}/appStoreReviewScreenshot`); } catch (e) { if (e.status !== 404) throw e; }
  if (!shot || !shot.data) await upload('sub', 'subscriptions', id, `${dir}/pass.png`);
  console.log(pid, id, (await call('GET', `v1/subscriptions/${id}`)).data.attributes.state);
}
process.exit(0);
