// Renders the base pictures for the picture-based viewer.
// Usage: node tools/bake.mjs <what> [args]
//   views <wide|tall> [scale] [only-index]   site from each fixed angle
//   panos [id]                               360° room pictures
//   plans                                    furnished plans from above
//   info                                     bearings of doorways per panorama (bake/panos.json)
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { mkdirSync, writeFileSync } from 'node:fs';
const [what, a1, a2, a3] = process.argv.slice(2);
const url = process.env.BAKE_URL || 'http://127.0.0.1:8766/index.html';
mkdirSync('bake', { recursive: true });
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--no-sandbox', '--js-flags=--max-old-space-size=4096'] });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })).newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 800)));
page.on('console', (m) => { if (m.type() === 'error') console.log('[console]', m.text().slice(0, 300)); });
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction('window.bake && window.bake.ready', null, { timeout: 120000 });
await page.waitForTimeout(3000);
const save = (file, dataUrl) => { writeFileSync(file, Buffer.from(dataUrl.split(',')[1], 'base64')); console.log('saved', file); };
const ext = (d) => (d.startsWith('data:image/webp') ? 'webp' : d.startsWith('data:image/png') ? 'png' : 'jpg');
if (what === 'views') {
  const n = await page.evaluate(`bake.RINGS[${JSON.stringify(a1)}].n`);
  for (let i = 0; i < n; i++) {
    if (a3 !== undefined && +a3 !== i) continue;
    const d = await page.evaluate(`bake.view(${JSON.stringify(a1)}, ${i}, ${+a2 || 1})`);
    save(`bake/${a1}-${String(i).padStart(2, '0')}.${ext(d)}`, d);
  }
} else if (what === 'panos') {
  const ids = await page.evaluate('bake.PANOS.map((p) => p.id)');
  for (const id of ids) { if (a1 && a1 !== id) continue; const d = await page.evaluate(`bake.pano(${JSON.stringify(id)}, ${+a2 || 4096}, ${+a3 || 1536})`); save(`bake/pano-${id}.${ext(d)}`, d); }
} else if (what === 'plans') {
  for (const k of ['1', '2', '3']) { const d = await page.evaluate(`bake.plan(${JSON.stringify(k)})`); save(`bake/plan-${k}.${ext(d)}`, d); }
} else if (what === 'info') {
  const ids = await page.evaluate('bake.PANOS.map((p) => p.id)');
  const out = {}; for (const id of ids) out[id] = await page.evaluate(`bake.panoInfo(${JSON.stringify(id)})`);
  writeFileSync('bake/panos.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out));
}
await browser.close();
