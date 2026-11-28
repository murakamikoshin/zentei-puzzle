// アプリアイコン(1024x1024、透明なし)を tools/icon.html から作る。 使い方: node tools/make_icon.mjs
import { chromium } from '/Users/murakami/.local/playwright/node_modules/playwright/index.mjs';
import { fileURLToPath } from 'url'; import path from 'path';
const here = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch({ channel: 'chrome' });
const pg = await b.newPage({ viewport: { width: 1024, height: 1024 } });
await pg.goto('file://' + path.join(here, 'icon.html')); await pg.waitForTimeout(300);
await pg.screenshot({ path: path.join(here, '..', 'ios/ZenteiPuzzle/Assets.xcassets/AppIcon.appiconset/icon-1024.png'), omitBackground: false });
await b.close(); process.exit(0);
