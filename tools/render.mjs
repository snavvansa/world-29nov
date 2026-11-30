// Build step only (not run at grading): renders page/index.html to a 1024 x 1024 PNG with Playwright Chromium.
// usage: PW_DIR=<dir holding node_modules/playwright> node tools/render.mjs [out.png]
// It warns about any box whose text spills (taller or wider than its box) and anything below the 1024 px fold.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const require = createRequire(join(process.env.PW_DIR ?? process.cwd(), 'package.json'));
const { chromium } = require('playwright');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(process.argv[2] ?? join(root, 'entry.png'));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(pathToFileURL(join(root, 'page', 'index.html')).href);
await page.waitForSelector('body[data-ready="1"]', { timeout: 5000 }).catch(() => errors.push('page never finished building'));
const problems = await page.evaluate(() => {
  const found = [];
  const sel = '.band, .lead, .lead h2, .lead p, .card, .card h3, .card p, .card .w, .num, .num .l, .more li, .regions div, .check .b, .more';
  for (const el of document.querySelectorAll(sel)) {
    const txt = (el.innerText || '').slice(0, 50).replace(/\n/g, ' ');
    if (el.scrollHeight > el.clientHeight + 1) found.push(`tall  ${el.className}: ${txt} (${el.scrollHeight} > ${el.clientHeight})`);
    if (el.scrollWidth > el.clientWidth + 1) found.push(`wide  ${el.className}: ${txt} (${el.scrollWidth} > ${el.clientWidth})`);
  }
  // text blocks inside cards and leads must end inside their box
  for (const box of document.querySelectorAll('.lead, .card')) {
    const b = box.getBoundingClientRect();
    for (const t of box.querySelectorAll('h2, h3, p')) {
      const r = t.getBoundingClientRect();
      if (r.bottom > b.bottom + 0.5) found.push(`cut   ${t.tagName} in ${box.className}: ${(t.innerText || '').slice(0, 40)} (ends ${Math.round(r.bottom - b.bottom)}px below)`);
    }
  }
  const last = [...document.querySelectorAll('.band')].reduce((m, el) => Math.max(m, el.getBoundingClientRect().bottom), 0);
  if (last > 1024) found.push(`fold  page ends at ${Math.round(last)}px`);
  return found;
});
await page.screenshot({ path: out, type: 'png', clip: { x: 0, y: 0, width: 1024, height: 1024 } });
await browser.close();
console.log('wrote', out);
if (errors.length) console.log('page errors:\n' + errors.join('\n'));
if (problems.length) console.log('layout:\n' + problems.join('\n'));
