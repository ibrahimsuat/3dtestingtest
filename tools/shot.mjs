// Usage: node tools/shot.mjs <url> <out.png> [width] [height] [waitMs] [evalJs]
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const [url, out, w = '1440', h = '900', wait = '2500', js = ''] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[console]', m.type(), m.text().slice(0, 400)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 600)));
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(+wait);
if (js) { const r = await page.evaluate(js); if (r !== undefined) console.log('eval:', JSON.stringify(r)); await page.waitForTimeout(1800); }
await page.screenshot({ path: out });
await browser.close();
console.log('saved', out);
