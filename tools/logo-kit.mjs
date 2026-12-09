// Logo kit (task 1.5): builds clean SVG variants of the „nobil." wordmark and the app/favicon icons
// from the original paths in src/assets/brand/logo-original.svg. Only refinement — shapes and colours stay identical.
//   node tools/logo-kit.mjs            → SVGs in src/assets/brand/
//   node tools/logo-kit.mjs --png      → also PNG icons via headless Chrome (favicon 32, apple-touch 180, 192, 512)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BRAND = path.resolve(import.meta.dirname, '../src/assets/brand');
const src = fs.readFileSync(`${BRAND}/logo-original.svg`, 'utf8');
const round = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(+(+n).toFixed(2)));
const paths = [...src.matchAll(/<path d="([^"]+)" fill="([^"]+)"\/>/g)].map(([, d, fill]) => ({ d: round(d), fill }));
const dot = paths.find((p) => p.fill === '#EF7830');
const letters = paths.filter((p) => p !== dot); // l, i, b, o, n (right to left in the source)
const n = letters.at(-1);

const INK = '#27282E'; // logo wordmark graphite — kept as in the original logo
const SUN = '#EF7830';
const WHITE = '#FFFFFF';

const wordmark = (letterFill, dotFill, title = 'Nobil Solar') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 122 36" role="img" aria-labelledby="t">
<title id="t">${title}</title>
${letters.map((p) => `<path fill="${letterFill}" d="${p.d}"/>`).join('\n')}
<path fill="${dotFill}" d="${dot.d}"/>
</svg>
`;

// icon geometry: the „n" (x 0.34–23.47, y 9.95–35.37) and the dot (diameter 9.2), spaced like „l." in the wordmark (gap 6.23)
const S = 512;
const iconA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}">
<rect width="${S}" height="${S}" fill="${INK}"/>
<circle cx="${S / 2}" cy="${S / 2}" r="${S * 0.17}" fill="${SUN}"/>
</svg>
`;
const nW = 23.47 - 0.34, gap = 6.23, dotD = 9.2;
const groupW = nW + gap + dotD, groupTop = 9.95, groupBottom = 35.86, groupH = groupBottom - groupTop;
const scale = (S * 0.58) / groupW;
const tx = (S - groupW * scale) / 2 - 0.34 * scale;
const ty = (S - groupH * scale) / 2 - groupTop * scale;
const dotShift = 23.47 + gap - 112.13; // move the dot from after „l" to after „n"
const iconB = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}">
<rect width="${S}" height="${S}" fill="${INK}"/>
<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(4)})">
<path fill="${WHITE}" d="${n.d}"/>
<path fill="${SUN}" transform="translate(${dotShift.toFixed(2)} 0)" d="${dot.d}"/>
</g>
</svg>
`;

const files = {
  'logo.svg': wordmark(INK, SUN),
  'logo-on-dark.svg': wordmark(WHITE, SUN),
  'logo-mono-dark.svg': wordmark(INK, INK),
  'logo-mono-light.svg': wordmark(WHITE, WHITE),
  'icon-a-punkt.svg': iconA,
  'icon-b-n.svg': iconB,
};
for (const [name, svg] of Object.entries(files)) fs.writeFileSync(`${BRAND}/${name}`, svg);
console.log('svg:', Object.keys(files).join(', '));

if (process.argv.includes('--png')) {
  // headless Chrome via CDP (same approach as tools/screenshot-pages.mjs — no extra dependency)
  const icon = process.argv[process.argv.indexOf('--png') + 1] || 'icon-b-n.svg';
  const OUT = path.resolve(import.meta.dirname, '../src/assets/icons/app');
  fs.mkdirSync(OUT, { recursive: true });
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-icons-'));
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new', '--remote-debugging-port=9334', `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank',
  ], { stdio: 'ignore' });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch('http://127.0.0.1:9334/json')).json()).find((t) => t.type === 'page'); } catch {}
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', ({ data }) => { const m = JSON.parse(data); if (pending.has(m.id)) pending.get(m.id)(m), pending.delete(m.id); });
  const send = (method, params = {}) => new Promise((resolve) => { const n = ++id; pending.set(n, (m) => resolve(m.result)); ws.send(JSON.stringify({ id: n, method, params })); });
  const svg = fs.readFileSync(`${BRAND}/${icon}`, 'utf8');
  try {
    for (const [size, name] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png']]) {
      await send('Emulation.setDeviceMetricsOverride', { width: size, height: size, deviceScaleFactor: 1, mobile: false });
      const html = `<!doctype html><style>html,body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`;
      await send('Page.navigate', { url: `data:text/html;base64,${Buffer.from(html).toString('base64')}` });
      await sleep(300);
      const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: size, height: size, scale: 1 } });
      fs.writeFileSync(`${OUT}/${name}`, Buffer.from(data, 'base64'));
    }
  } finally {
    ws.close();
    chrome.kill();
  }
  fs.copyFileSync(`${BRAND}/${icon}`, `${OUT}/favicon.svg`);
  fs.writeFileSync(`${OUT}/site.webmanifest`, JSON.stringify({
    name: 'Nobil Solar', short_name: 'Nobil', lang: 'de',
    icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }],
    theme_color: '#1F2024', background_color: '#FFFFFF', display: 'browser',
  }, null, 2) + '\n');
  console.log('icons:', fs.readdirSync(OUT).join(', '));
}
