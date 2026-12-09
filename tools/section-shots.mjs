// Per-section screenshots of one prototype page (for before/after layout reviews). Needs `npm run dev`.
// node tools/section-shots.mjs <page.html> <out-dir> [width …]   (default widths 1440 375)
// Writes <out-dir>/<width>/<nn>-<section-id>.jpg + index.json (section list with heights + spacing metrics).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [pageName, outDir, ...w] = process.argv.slice(2);
if (!pageName || !outDir) throw new Error('usage: node tools/section-shots.mjs <page.html> <out-dir> [width …]');
const WIDTHS = (w.length ? w : ['1440', '375']).map(Number);
const URL = `http://127.0.0.1:5173/${pageName}`;

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-sec-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  // port 0 = Chrome picks a free port (no clash with review-pages / a stale run) and writes it into the profile
  try { const port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
const events = [];
ws.addEventListener('message', ({ data }) => {
  const m = JSON.parse(data);
  if (m.id && pending.has(m.id)) pending.get(m.id)(m), pending.delete(m.id);
  else if (m.method) events.push(m.method);
});
const send = (method, params = {}) => new Promise((res, rej) => {
  const n = ++id;
  pending.set(n, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result)));
  ws.send(JSON.stringify({ id: n, method, params }));
});
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

await send('Page.enable');
const index = {};
for (const width of WIDTHS) {
  const mobile = width < 768;
  await send('Emulation.setDeviceMetricsOverride', { width, height: mobile ? 812 : 900, deviceScaleFactor: 1, mobile });
  // static fallback: every reveal finished, pinned scenes laid out flat — the layout itself is what we review
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  events.length = 0;
  await send('Page.navigate', { url: URL });
  for (let i = 0; i < 200 && !events.includes('Page.loadEventFired'); i++) await sleep(100);
  await evaluate(`(async () => { document.getElementById('consent')?.remove(); for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } scrollTo(0, 0); await new Promise(r => setTimeout(r, 1200)); })()`);
  await evaluate(`document.head.insertAdjacentHTML('beforeend', '<style>.site-header{position:absolute!important} .wa-float,[class*=whatsapp-float],.mobile-cta{display:none!important}</style>')`);
  const secs = await evaluate(`[...document.querySelectorAll('main > section, main > div > section, body > footer, .site-footer')].filter((s) => s.offsetHeight > 0).map((s, i) => {
    const r = s.getBoundingClientRect(); const cs = getComputedStyle(s);
    const h = s.querySelector('h1, h2');
    return { i, id: s.id || s.className.split(' ')[0], cls: s.className, title: h ? h.textContent.trim().replace(/\\s+/g, ' ') : '',
      y: r.top + scrollY, h: r.height, pt: cs.paddingTop, pb: cs.paddingBottom, bg: cs.backgroundColor };
  })`);
  const dir = path.join(outDir, String(width));
  fs.mkdirSync(dir, { recursive: true });
  for (const s of secs) {
    const { data } = await send('Page.captureScreenshot', {
      format: 'jpeg', quality: 78, captureBeyondViewport: true, clip: { x: 0, y: s.y, width, height: Math.min(s.h, 12000), scale: 1 },
    });
    s.file = `${width}/${String(s.i).padStart(2, '0')}-${s.id}.jpg`;
    fs.writeFileSync(path.join(outDir, s.file), Buffer.from(data, 'base64'));
  }
  index[width] = secs;
  console.log(width, secs.map((s) => `${s.id}:${Math.round(s.h)}`).join('  '));
}
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index, null, 1));
ws.close();
chrome.kill(); await sleep(800); try { chrome.kill('SIGKILL'); } catch {}
try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
