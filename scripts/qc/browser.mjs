/** Builds the inspection page once, serves it, and drives it in a headless browser. */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import esbuild from 'esbuild';
import { ROOT } from './record.mjs';

const OUT = path.join(ROOT, '.tmp', 'qc');
const HERE = path.join(ROOT, 'scripts/qc');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json' };

/** @tailwindcss/postcss is what the app itself builds its styles with. */
async function css() {
  const require = createRequire(path.join(ROOT, 'package.json'));
  const postcss = require('postcss');
  const tailwind = require('@tailwindcss/postcss');
  const from = path.join(ROOT, 'app/globals.css');
  const done = await postcss([tailwind()]).process(fs.readFileSync(from, 'utf8'), { from });
  return done.css;
}

export async function buildPage() {
  // One folder per run, so that several inspections can run at the same time.
  const dir = path.join(OUT, `page-${process.pid}`);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const [, styles] = await Promise.all([
    esbuild.build({
      entryPoints: { page: path.join(HERE, 'harness/page.tsx') },
      bundle: true,
      splitting: true,
      format: 'esm',
      outdir: dir,
      jsx: 'automatic',
      conditions: ['production', 'module'],
      alias: { '@': ROOT, 'next/dynamic': path.join(HERE, 'harness/next-dynamic.tsx') },
      loader: { '.woff2': 'file', '.ttf': 'file' },
      define: { 'process.env.NODE_ENV': '"production"', 'process.env.IS_PREACT': '"false"' },
      logLevel: 'error',
    }),
    css(),
  ]);
  fs.writeFileSync(path.join(dir, 'app.css'), styles);
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/page.css"><link rel="stylesheet" href="/app.css">
<style>:root{--font-sans:"DejaVu Sans",sans-serif;--font-mono:"DejaVu Sans Mono",monospace}body{margin:0}
body[data-silent="1"] [data-testid^="section-3d-caption"],body[data-silent="1"] [data-testid^="section-3d-bottom-dock"],body[data-silent="1"] .anime-floating-callout,body[data-silent="1"] [data-testid^="section-3d-cutaway-btn"],body[data-silent="1"] [data-testid^="section-3d-fullpage-btn"]{visibility:hidden!important}</style>
</head><body><div id="root"></div><script type="module" src="/page.js"></script></body></html>`
  );
  return dir;
}

export async function open(workers = 1) {
  let chromium;
  try {
    ({ chromium } = createRequire(path.join(HERE, 'package.json'))('playwright-core'));
  } catch {
    throw new Error('Browser driver missing. Run: npm install --prefix scripts/qc && npx playwright@1.49.1 install chromium');
  }
  const dir = await buildPage();
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    const file = [path.join(dir, url === '/' ? 'index.html' : url), path.join(ROOT, 'public', url)].find((f) => {
      const ok = f.startsWith(dir) || f.startsWith(path.join(ROOT, 'public'));
      return ok && fs.existsSync(f) && fs.statSync(f).isFile();
    });
    if (!file) return void res.writeHead(404).end();
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  // Pages of one browser share a single software-rendering process, so each worker gets a browser.
  const browsers = await Promise.all(
    Array.from({ length: workers }, () =>
      chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
    )
  );
  const load = browsers.map(() => 0);
  return {
    async page(query) {
      const slot = load.indexOf(Math.min(...load));
      load[slot]++;
      const page = await browsers[slot].newPage({ viewport: { width: 1440, height: 900 } });
      page.on('close', () => load[slot]--);
      // Other work on the machine slows software rendering; a slow frame is not a defect.
      page.setDefaultTimeout(120000);
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 300)));
      page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
      await page.goto(`${base}?${new URLSearchParams(query)}`, { waitUntil: 'load' });
      return { page, errors };
    },
    /** Joins data-URL images into one JPEG grid. */
    async sheet(cells, cols, w = 480, h = 280) {
      const page = await browsers[0].newPage({ viewport: { width: w * cols, height: h * Math.ceil(cells.length / cols) } });
      await page.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${w}px)">${cells.map((c) => `<img src="${c}" width="${w}" height="${h}">`).join('')}</body>`);
      await page.waitForFunction(() => [...document.images].every((i) => i.complete));
      const out = await page.screenshot({ type: 'jpeg', quality: 82 });
      await page.close();
      return out;
    },
    async close() {
      await Promise.all(browsers.map((x) => x.close()));
      server.close();
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

/** Runs jobs with a fixed number of workers so a 16-core machine is not overloaded. */
export async function pool(jobs, size) {
  const out = new Array(jobs.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, jobs.length) }, async () => {
      while (next < jobs.length) {
        const i = next++;
        out[i] = await jobs[i]();
      }
    })
  );
  return out;
}
