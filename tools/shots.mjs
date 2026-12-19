// Usage: node tools/shots.mjs <url> <width> <height> <stepsJson>
// steps: [{ js?: string, out?: string, wait?: ms }]
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const [url, w, h, stepsFile] = process.argv.slice(2);
const steps = JSON.parse(readFileSync(stepsFile, 'utf8'));
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: process.env.TOUCH === '1', isMobile: process.env.TOUCH === '1' });
const page = await ctx.newPage();
page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/ReadPixels|toNonIndexed|favicon/.test(t)) console.log('[console]', m.type(), t.slice(0, 500)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 800)));
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(4000);
for (const s of steps) {
  if (s.js) { try { const r = await page.evaluate(s.js); if (r !== undefined && r !== null) console.log('eval:', JSON.stringify(r).slice(0, 800)); } catch (e) { console.log('[eval error]', e.message.slice(0, 500)); } }
  if (s.click) await page.click(s.click).catch((e) => console.log('[click error]', s.click, e.message.slice(0, 200)));
  if (s.mouse) await page.mouse.click(s.mouse[0], s.mouse[1]);
  await page.waitForTimeout(s.wait ?? 1500);
  if (s.out) { await page.screenshot({ path: s.out, timeout: 240000 }); console.log('saved', s.out); }
}
await browser.close();
