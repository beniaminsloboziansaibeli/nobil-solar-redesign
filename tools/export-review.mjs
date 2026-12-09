// Exports the prototype as a self-contained, clickable copy for a review (e.g. a Claude artifact the owners open in a browser):
// every final page as a flat .html file with relative links, plus dist/ and only the assets the pages use. Needs `npm run dev`.
// Run: node tools/export-review.mjs <out-dir> [--share]   → <out-dir>/<page>.html, dist/…, assets/…  (the out-dir's index.html is yours)
// --share: only JPEG/PNG/WebP image files (what a public Claude artifact accepts): AVIF <source>s dropped (WebP stays), the icon
// sprite inlined into each page, SVG logos rasterised to PNG at 3× via headless Chrome, SVG favicon + manifest links dropped.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = 'http://127.0.0.1:5173';
const args = process.argv.slice(2);
const SHARE = args.includes('--share');
const outArg = args.find((a) => !a.startsWith('--'));
if (!outArg) throw new Error('usage: node tools/export-review.mjs <out-dir> [--share]');
const OUT = path.resolve(outArg);

// live URL → flat file name ('/' is startseite.html, so the out-dir's index.html stays free for a review page)
const URLS = ['/', '/home-top-produkte/', '/photovoltaik/', '/photovoltaik-munchen/', '/stromspeicher/', '/warmepumpen/', '/muenchen-waermepumpen/',
  '/klimaange/', '/wallbox/', '/energiemanagement/', '/notstrom/', '/uber-uns/', '/kontakt/', '/vielen-dank/', '/projects/',
  '/project/bobingen/', '/project/sachsen/', '/blog/', '/blog/photovoltaik-mit-oder-ohne-speicher/', '/blog/solarenergie-vorteile-nachteile/',
  '/quiz/', '/impressum/', '/datenschutzerklarung/'];
const fileOf = (url) => (url === '/' ? 'startseite.html' : `${url.replace(/^\/|\/$/g, '').replaceAll('/', '-')}.html`);
const MAP = new Map(URLS.map((u) => [u, fileOf(u)]));

const rewrite = (html) => html
  // the dev server's live-reload client
  .replace(/<script type="module">(?:(?!<\/script>)[\s\S])*__reload(?:(?!<\/script>)[\s\S])*<\/script>/g, '')
  // page links + form actions: /slug/#x → slug.html#x; pages not exported → #
  .replace(/\b(href|action)="(\/(?!dist\/|assets\/)[^"#?]*)([?#][^"]*)?"/g, (m, attr, p, rest = '') => {
    const target = MAP.get(p) || MAP.get(`${p}/`);
    return `${attr}="${target ? target + rest : rest || '#'}"`;
  })
  // root-absolute assets everywhere (attributes, srcset lists, inline url()) → relative
  .replace(/(["'\s,(])\/(dist|assets)\//g, '$1$2/');

// --share: the sprite's symbols, ids prefixed (they must not clash with ids of the page), hidden right after <body>
const SPRITE = fs.readFileSync(path.join(ROOT, 'src/assets/icons/sprite.svg'), 'utf8')
  .replace(/<\?xml[^>]*>\s*/, '').replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<svg\b/, '<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"')
  .replace(/<symbol id="([^"]+)"/g, '<symbol id="i-$1"');
const shareable = (html) => html
  .replace(/<source\b[^>]*type="image\/avif"[^>]*>/g, '')
  .replace(/<link\b[^>]*(favicon\.svg|site\.webmanifest)[^>]*>\s*/g, '')
  .replace(/href="assets\/icons\/sprite\.svg#/g, 'href="#i-')
  .replace(/(src="assets\/(?:brand|images\/partners)\/[^"]+)\.svg"/g, '$1.png"')
  .replace(/(<body\b[^>]*>)/, `$1\n${SPRITE}`);

fs.mkdirSync(OUT, { recursive: true });
const used = new Set();
for (const [url, file] of MAP) {
  const res = await fetch(BASE + url);
  if (!res.ok) throw new Error(`${url}: ${res.status} (is npm run dev running?)`);
  let html = rewrite(await res.text());
  if (SHARE) html = shareable(html);
  for (const m of html.matchAll(/\b(assets\/[A-Za-z0-9_./%-]+)/g)) used.add(decodeURIComponent(m[1]).replace(/[.,]$/, ''));
  fs.writeFileSync(path.join(OUT, file), html);
}

const copy = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); };
let assets = 0;
const toRaster = [];
for (const rel of used) {
  const clean = rel.split('#')[0];
  if (SHARE && clean.endsWith('.png') && !fs.existsSync(path.join(ROOT, 'src', clean)) && fs.existsSync(path.join(ROOT, 'src', clean.replace(/\.png$/, '.svg')))) {
    toRaster.push(clean); continue;
  }
  const src = path.join(ROOT, 'src', clean);
  if (fs.existsSync(src) && fs.statSync(src).isFile()) { copy(src, path.join(OUT, clean)); assets++; }
  else console.warn('missing asset', rel);
}
if (toRaster.length) await rasterise(toRaster);
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
const dist = walk(path.join(ROOT, 'dist')).filter((f) => !f.endsWith('.map'));
for (const f of dist) copy(f, path.join(OUT, path.relative(ROOT, f)));
console.log(`${MAP.size} pages · ${assets} assets · ${dist.length} dist files → ${OUT}`);

// --share: SVG logos → PNG at 3× (transparent), via headless Chrome + CDP (no dependencies)
async function rasterise(list) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-raster-'));
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=9337', `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let target;
  for (let i = 0; i < 50 && !target; i++) { await sleep(200); try { target = (await (await fetch('http://127.0.0.1:9337/json')).json()).find((t) => t.type === 'page'); } catch {} }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const pending = new Map(); const events = [];
  ws.addEventListener('message', ({ data }) => { const m = JSON.parse(data); if (m.id && pending.has(m.id)) pending.get(m.id)(m), pending.delete(m.id); else if (m.method) events.push(m.method); });
  const send = (method, params = {}) => new Promise((res, rej) => { const n = ++id; pending.set(n, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result))); ws.send(JSON.stringify({ id: n, method, params })); });
  await send('Page.enable');
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  for (const png of list) {
    const svg = path.join(ROOT, 'src', png.replace(/\.png$/, '.svg'));
    const vb = fs.readFileSync(svg, 'utf8').match(/viewBox="([^"]+)"/)[1].split(/[\s,]+/).map(Number);
    const [w, h] = [Math.ceil(vb[2]), Math.ceil(vb[3])];
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 3, mobile: false });
    events.length = 0;
    await send('Page.navigate', { url: `file://${svg}` });
    for (let i = 0; i < 50 && !events.includes('Page.loadEventFired'); i++) await sleep(100);
    const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
    const out = path.join(OUT, png);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(data, 'base64'));
  }
  ws.close(); chrome.kill(); await sleep(500);
  console.log(`${list.length} SVG logos → PNG`);
}
