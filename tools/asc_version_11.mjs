// バージョン 1.1 を App Store Connect に用意する(審査へ出す手前まで)。何度流してもよい。
//   node tools/asc_version_11.mjs text     … バージョン・名前・文章・審査メモ・ビルド
//   node tools/asc_version_11.mjs media    … スクショ・紹介動画
//   node tools/asc_version_11.mjs check    … 読み戻して突き合わせ
import { connect, APP, LOC } from './asc_lib.mjs';
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), S = JSON.parse(fs.readFileSync(path.join(root, 'docs/store_text.json'), 'utf8'));
const mode = process.argv[2], { p, call, all } = await connect();
const L = { ...LOC, 'en-GB': 'en-GB', 'en-AU': 'en-AU', 'en-CA': 'en-CA' }, MEDIA = { 'en-GB': 'en', 'en-AU': 'en', 'en-CA': 'en' };
export const NOTES = `This is a logic puzzle game. No login or account is required. The app has no servers; progress is stored on the device.

NEW IN 1.1
- App Tracking Transparency: the prompt is shown after the 3rd cleared puzzle (or when the user first chooses to watch a video), no longer at launch. Everything works whether you allow or deny it.
- Ads: rewarded videos are always optional. Interstitials only appear when tapping "Next" after a puzzle, from the 9th cleared puzzle on, at most once every 3 clears.
- New in-app purchases (submitted with this version), all on Home > "Plans" (bottom of the home screen):
  1) Rule Pass, auto-renewable: 1 year (7-day free trial) and 1 month. It unlocks the EX puzzles, 70 puzzles a month (30 + 10 every week; new sets are generated from the date and arrive on the 1st, 8th, 15th and 22nd of every month), all past daily puzzles, and detailed stats; it also removes ads and makes hints unlimited.
  2) Rule Pass Forever, the same content as a one-time purchase.
  3) EX Puzzles 50, one-time: unlocks the 50 EX puzzles only. Also offered at the bottom of Home > "EX puzzles" (opens after 15 cleared stages).
  Price, length, auto-renewal terms, Terms of Use (Apple standard EULA), Privacy Policy and Restore are on the Plans screen.
- "Mind age" is a light-hearted result for a 6-puzzle time trial. The screen states that it is just for fun and not a medical test.

ロジックパズルです。ログインは不要です。ATT の確認は、3問解いたあと（または最初に動画を選んだとき）に出ます。プランと購入は、ホーム画面の下の「プラン」からご確認いただけます。`;
const md5 = b => crypto.createHash('md5').update(b).digest('hex');

// ---- バージョン
let ver = (await all(`v1/apps/${APP}/appStoreVersions?limit=5`)).find(v => v.attributes.versionString === '1.1');
if (!ver && mode === 'text') ver = (await call('POST', 'v1/appStoreVersions', { data: { type: 'appStoreVersions', attributes: { platform: 'IOS', versionString: '1.1', releaseType: 'AFTER_APPROVAL', copyright: S.common.copyright }, relationships: { app: { data: { type: 'apps', id: APP } } } } })).data;
console.log('version', ver.id, ver.attributes.appStoreState);
const vl = async () => Object.fromEntries((await all(`v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations?limit=50`)).map(x => [x.attributes.locale, x]));
const info = (await all(`v1/apps/${APP}/appInfos?limit=5`)).find(x => !['READY_FOR_SALE', 'READY_FOR_DISTRIBUTION'].includes(x.attributes.state || x.attributes.appStoreState));
const il = async () => Object.fromEntries((await all(`v1/appInfos/${info.id}/appInfoLocalizations?limit=50`)).map(x => [x.attributes.locale, x]));

if (mode === 'text') {
  let V = await vl(), I = await il();
  const privacy = I.ja.attributes.privacyPolicyUrl;
  for (const [k, loc] of Object.entries(L)) {
    const t = S[k], at = { description: t.description, keywords: t.keywords, promotionalText: t.promotionalText, whatsNew: t.whatsNew, supportUrl: S.common.supportUrl, marketingUrl: S.common.marketingUrl };
    if (V[loc]) await call('PATCH', `v1/appStoreVersionLocalizations/${V[loc].id}`, { data: { type: 'appStoreVersionLocalizations', id: V[loc].id, attributes: at } });
    else await call('POST', 'v1/appStoreVersionLocalizations', { data: { type: 'appStoreVersionLocalizations', attributes: { locale: loc, ...at }, relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: ver.id } } } } });
    I = await il();
    for (const name of [t.name, ...(t.altNames || [])]) {
      const ia = { name, subtitle: t.subtitle, privacyPolicyUrl: privacy };
      try {
        if (I[loc]) await call('PATCH', `v1/appInfoLocalizations/${I[loc].id}`, { data: { type: 'appInfoLocalizations', id: I[loc].id, attributes: ia } });
        else await call('POST', 'v1/appInfoLocalizations', { data: { type: 'appInfoLocalizations', attributes: { locale: loc, ...ia }, relationships: { appInfo: { data: { type: 'appInfos', id: info.id } } } } });
        console.log('文章', loc, name); break;
      } catch (e) { console.log('!! 名前', loc, name, e.message.slice(0, 400)); }
    }
  }
  const rd = await call('GET', `v1/appStoreVersions/${ver.id}/appStoreReviewDetail`).catch(() => null);
  if (rd && rd.data) await call('PATCH', `v1/appStoreReviewDetails/${rd.data.id}`, { data: { type: 'appStoreReviewDetails', id: rd.data.id, attributes: { notes: NOTES, demoAccountRequired: false } } }); else console.log('!! 審査の連絡先がない');
  const b = (await all(`v1/builds?filter[app]=${APP}&filter[preReleaseVersion.version]=1.1&sort=-uploadedDate&limit=5`))[0];
  console.log('build', b.attributes.version, b.attributes.processingState);
  if (b.attributes.processingState === 'VALID') await call('PATCH', `v1/appStoreVersions/${ver.id}/relationships/build`, { data: { type: 'builds', id: b.id } });
}

if (mode === 'media') {
  const V = await vl(), only = process.argv.slice(3);
  const put = async (type, rel, relType, relId, file, extra = {}) => {
    const buf = fs.readFileSync(file), r = await call('POST', `v1/${type}`, { data: { type, attributes: { fileName: path.basename(file), fileSize: buf.length, ...extra }, relationships: { [rel]: { data: { type: relType, id: relId } } } } });
    for (const op of r.data.attributes.uploadOperations) { const h = {}; for (const x of op.requestHeaders) h[x.name] = x.value; let ok = false; for (let t = 0; t < 3 && !ok; t++) { try { ok = (await fetch(op.url, { method: op.method, headers: h, body: buf.subarray(op.offset, op.offset + op.length) })).ok; } catch (e) {} } if (!ok) throw new Error('送れない ' + file); }
    await call('PATCH', `v1/${type}/${r.data.id}`, { data: { type, id: r.data.id, attributes: { uploaded: true, sourceFileChecksum: md5(buf) } } }); return r.data.id;
  };
  for (const [k, loc] of Object.entries(L)) {
    if (only.length && !only.includes(k)) continue;
    const src = MEDIA[k] || k, id = V[loc].id, sets = await all(`v1/appStoreVersionLocalizations/${id}/appScreenshotSets?limit=50`);
    console.log(loc, 'いまの枠', sets.map(s => s.attributes.screenshotDisplayType).join() || 'なし');
    let set = sets.find(s => s.attributes.screenshotDisplayType === 'APP_IPHONE_67'), files = [1, 2, 3, 4, 5, 6, 7, 8].map(i => path.join(root, `docs/store_screenshots/${src}/0${i}.jpg`)), want = files.map(f => md5(fs.readFileSync(f)));
    if (!set) set = (await call('POST', 'v1/appScreenshotSets', { data: { type: 'appScreenshotSets', attributes: { screenshotDisplayType: 'APP_IPHONE_67' }, relationships: { appStoreVersionLocalization: { data: { type: 'appStoreVersionLocalizations', id } } } } })).data;
    const cur = await all(`v1/appScreenshotSets/${set.id}/appScreenshots?limit=20`);
    if (cur.map(x => x.attributes.sourceFileChecksum).join() !== want.join()) {
      for (const x of cur) await call('DELETE', `v1/appScreenshots/${x.id}`);   // 1.0 から引き継がれた古い絵。1.1 の中だけの入れ替え
      const ids = []; for (const f of files) ids.push(await put('appScreenshots', 'appScreenshotSet', 'appScreenshotSets', set.id, f));
      await call('PATCH', `v1/appScreenshotSets/${set.id}/relationships/appScreenshots`, { data: ids.map(x => ({ type: 'appScreenshots', id: x })) });
    }
    const ps = await all(`v1/appStoreVersionLocalizations/${id}/appPreviewSets?limit=50`); let pv = ps.find(s => s.attributes.previewType === 'IPHONE_67');
    if (!pv) pv = (await call('POST', 'v1/appPreviewSets', { data: { type: 'appPreviewSets', attributes: { previewType: 'IPHONE_67' }, relationships: { appStoreVersionLocalization: { data: { type: 'appStoreVersionLocalizations', id } } } } })).data;
    if (!(await all(`v1/appPreviewSets/${pv.id}/appPreviews?limit=5`)).length) await put('appPreviews', 'appPreviewSet', 'appPreviewSets', pv.id, path.join(root, `docs/store_preview/${src}.mp4`), { mimeType: 'video/mp4', previewFrameTimeCode: '00:00:07:00' });
    console.log('絵と動画', loc);
  }
}

if (mode === 'check') {
  const V = await vl(), I = await il(); let ng = 0; const say = (ok, ...a) => { if (!ok) { ng++; console.log('NG', ...a); } };
  for (const [k, loc] of Object.entries(L)) {
    const t = S[k], v = V[loc] && V[loc].attributes, n = I[loc] && I[loc].attributes; say(v && n, loc, 'がない'); if (!v || !n) continue;
    for (const f of ['description', 'keywords', 'promotionalText', 'whatsNew']) say(v[f] === t[f], loc, f, (v[f] || '').slice(0, 60)); say(v.marketingUrl === S.common.marketingUrl && v.supportUrl === S.common.supportUrl, loc, 'url');
    say([t.name, ...(t.altNames || [])].includes(n.name) && n.subtitle === t.subtitle && n.privacyPolicyUrl, loc, n.name, n.subtitle, n.privacyPolicyUrl);
    const set = (await all(`v1/appStoreVersionLocalizations/${V[loc].id}/appScreenshotSets?limit=50`)).find(s => s.attributes.screenshotDisplayType === 'APP_IPHONE_67'), sh = set ? await all(`v1/appScreenshotSets/${set.id}/appScreenshots?limit=20`) : [];
    say(sh.length === 8 && sh.every(x => x.attributes.assetDeliveryState.state === 'COMPLETE'), loc, 'スクショ', sh.length, [...new Set(sh.map(x => JSON.stringify(x.attributes.assetDeliveryState)))].join());
    const ps = (await all(`v1/appStoreVersionLocalizations/${V[loc].id}/appPreviewSets?limit=50`))[0], pv = ps ? await all(`v1/appPreviewSets/${ps.id}/appPreviews?limit=5`) : [];
    say(pv.length === 1 && pv[0].attributes.assetDeliveryState.state === 'COMPLETE', loc, '動画', pv.length, pv[0] && JSON.stringify(pv[0].attributes.assetDeliveryState));
    console.log(loc, '|', n.name, '|', n.subtitle, '|', sh.length, '枚', pv.length, '本');
  }
  const b = await call('GET', `v1/appStoreVersions/${ver.id}/build`); say(b.data, 'ビルドがない'); if (b.data) console.log('build', b.data.attributes.version, b.data.attributes.processingState);
  console.log(ng ? `NG ${ng}件` : '全部OK');
}
process.exit(0);
