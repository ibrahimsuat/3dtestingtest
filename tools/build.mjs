import { build } from 'esbuild';
import { cpSync, mkdirSync, existsSync, copyFileSync, rmSync } from 'node:fs';

const dev = process.argv.includes('--dev');
// picture-based viewer when the pictures are there (public/site), live 3D otherwise or with --live
const photo = existsSync('public/site') && !process.argv.includes('--live');
const define = { __PHOTO__: String(photo) };
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/fonts', { recursive: true });
await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: !dev,
  sourcemap: dev,
  outfile: 'dist/app.js',
  define,
  legalComments: 'none',
  loader: { '.css': 'css' },
});
await build({ entryPoints: ['src/styles.css'], bundle: true, minify: !dev, external: ['*.woff2'], outfile: 'dist/app.css', logLevel: 'warning' });
copyFileSync('src/index.html', 'dist/index.html');
if (process.argv.includes('--bake')) {
  mkdirSync('bakeapp', { recursive: true });
  await build({ entryPoints: ['src/bake.js'], bundle: true, format: 'iife', target: 'es2020', outfile: 'bakeapp/bake.js', legalComments: 'none', define: { __PHOTO__: 'false' } });
  copyFileSync('src/bake.html', 'bakeapp/index.html');
}
copyFileSync('node_modules/@fontsource/marcellus/files/marcellus-latin-400-normal.woff2', 'dist/fonts/marcellus.woff2');
copyFileSync('node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2', 'dist/fonts/instrument-sans.woff2');
// Turkish letters (ğ ş İ) live in the latin-ext subsets
copyFileSync('node_modules/@fontsource/marcellus/files/marcellus-latin-ext-400-normal.woff2', 'dist/fonts/marcellus-ext.woff2');
copyFileSync('node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-ext-wght-normal.woff2', 'dist/fonts/instrument-sans-ext.woff2');
if (existsSync('public')) cpSync('public', 'dist', { recursive: true });
console.log('built', photo ? '(pictures)' : '(live 3D)');
