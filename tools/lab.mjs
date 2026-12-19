// Usage: node tools/lab.mjs <entry.js> [gpu|gl] [w] [h] [out.png] [waitMs]
// Builds one experiment, serves it from memory, opens it in headless Chrome and prints what the page logs.
import { build } from 'esbuild';
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import http from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
const [entry, backend = 'gpu', w = 640, h = 400, out = '', wait = 60000] = process.argv.slice(2);
const res = await build({ entryPoints: [entry], bundle: true, format: 'iife', target: 'es2022', write: false, define: { __PHOTO__: 'false' }, legalComments: 'none', logLevel: 'warning' });
const js = res.outputFiles[0].text;
const html = `<!doctype html><html><body style="margin:0;background:#222"><canvas id="c" style="width:${w}px;height:${h}px;display:block"></canvas><script>window.BACKEND=${JSON.stringify(backend)};</script><script src="/app.js"></script></body></html>`;
const types = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => {
  const u = q.url.split('?')[0];
  if (u === '/') { s.setHeader('content-type', 'text/html'); return s.end(html); }
  if (u === '/app.js') { s.setHeader('content-type', 'text/javascript'); return s.end(js); }
  const f = join('public', u); if (existsSync(f)) { s.setHeader('content-type', types[extname(f)] || 'application/octet-stream'); return s.end(readFileSync(f)); }
  s.statusCode = 404; s.end('no');
}).listen(0);
const port = srv.address().port;
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: [...(process.env.XARGS ? process.env.XARGS.split(' ') : []), '--enable-unsafe-webgpu', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--no-sandbox'] });
const page = await (await browser.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 })).newPage();
page.on('console', (m) => { const t = m.text(); if (!/favicon/.test(t)) console.log('[' + m.type() + ']', t.slice(0, 3000)); });
page.on('pageerror', (e) => console.log('[pageerror]', (e.stack || e.message).slice(0, 1500)));
await page.goto(`http://127.0.0.1:${port}/${process.env.Q ? "?" + process.env.Q : ""}`, { waitUntil: 'commit', timeout: 120000 });
try { await page.waitForFunction('window.__done === true', null, { timeout: +wait }); } catch (e) { console.log('[lab] timed out waiting for __done'); }
if (out) { await page.screenshot({ path: out }); console.log('saved', out); }
await browser.close(); srv.close();
