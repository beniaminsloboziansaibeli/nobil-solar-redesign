// Prints a deck HTML (1920×1080 slides) to PDF with headless Chrome, and optionally renders every slide as a JPEG
// for review. Run: node presentation/render.mjs <deck.html> <out.pdf> [--png <dir>] [--only 3,7]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [input, output] = process.argv.slice(2);
const flag = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; };
const pngDir = flag('--png');
const only = flag('--only')?.split(',').map(Number);

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-render-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=9337', `--user-data-dir=${profile}`, '--hide-scrollbars',
  '--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', 'about:blank',
], { stdio: 'ignore' });
const pad = (n) => String(n).padStart(2, '0');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = (await (await fetch('http://127.0.0.1:9337/json')).json()).find((t) => t.type === 'page'); } catch { /* starting */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let seq = 0;
const pending = new Map();
const events = [];
ws.addEventListener('message', ({ data }) => {
  const m = JSON.parse(data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  if (m.method) events.push(m);
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const n = ++seq;
  pending.set(n, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: n, method, params }));
});
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

await Promise.all(['Page.enable', 'Runtime.enable', 'Log.enable'].map((m) => send(m)));
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: pathToFileURL(path.resolve(input)).href });
for (let i = 0; i < 300 && !events.some((e) => e.method === 'Page.loadEventFired'); i++) await sleep(100);
await evaluate('document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode().catch(() => null))))');
const broken = await evaluate('[...document.images].filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src"))');
if (broken.length) console.warn('⚠ missing images:', broken.join(', '));
for (const e of events) if (e.method === 'Runtime.exceptionThrown' || (e.method === 'Log.entryAdded' && e.params.entry.level === 'error')) console.warn('⚠', JSON.stringify(e.params).slice(0, 200));

const count = await evaluate('document.querySelectorAll(".slide").length');
const slideTop = (i) => evaluate(`document.querySelectorAll(".slide")[${i}].getBoundingClientRect().top + scrollY`);
const shot = async (i, file, quality) => {
  // bring the slide into the viewport first: Chrome decodes large / WebP images lazily and would capture them blank
  await evaluate(`(async () => { const s = document.querySelectorAll(".slide")[${i}]; scrollTo(0, s.getBoundingClientRect().top + scrollY);
    await Promise.all([...s.querySelectorAll("img")].map((im) => im.decode().catch(() => null)));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); await new Promise((r) => setTimeout(r, 120)); })()`);
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality, captureBeyondViewport: true, clip: { x: 0, y: await slideTop(i), width: 1920, height: 1080, scale: 1 } });
  fs.writeFileSync(file, Buffer.from(data, 'base64'));
};
await evaluate('document.documentElement.classList.add("is-shot")');

if (pngDir) { // review images: the slides exactly as the browser draws them
  fs.mkdirSync(pngDir, { recursive: true });
  for (let i = 0; i < count; i++) if (!only || only.includes(i + 1)) await shot(i, path.join(pngDir, `${pad(i + 1)}.jpg`), 86);
  console.log(`${count} slides → ${pngDir}`);
}

if (output) {
  // pass 1 — art: everything but the text, at 2×
  const artDir = output.replace(/\.pdf$/, '-art');
  fs.mkdirSync(artDir, { recursive: true });
  await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 2, mobile: false });
  await evaluate(`document.head.insertAdjacentHTML('beforeend', '<style id="pass">.slide *:not(.art):not(.art *){color:transparent!important;text-decoration-color:transparent!important;text-shadow:none!important}</style>')`);
  await sleep(500);
  for (let i = 0; i < count; i++) await shot(i, path.join(artDir, `${pad(i + 1)}.jpg`), 84);
  // pass 2 — text only, on top of the art
  await evaluate(`(() => {
    document.getElementById('pass').textContent = '.slide .art,.slide img,.slide svg{visibility:hidden!important}' +
      '.slide *,.slide *::before,.slide *::after{background:transparent!important;border-color:transparent!important;box-shadow:none!important;outline:0!important}';
    document.documentElement.classList.remove('is-shot');
    document.querySelectorAll('.slide').forEach((s, i) => { s.style.background = 'url(' + ${JSON.stringify(pathToFileURL(artDir).href)} + '/' + String(i + 1).padStart(2, '0') + '.jpg) 0 0 / 1920px 1080px no-repeat'; });
    return Promise.all([...document.querySelectorAll('.slide')].map((s) => new Promise((r) => { const im = new Image(); im.onload = im.onerror = r; im.src = s.style.backgroundImage.slice(5, -2); })));
  })()`);
  const { data } = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
  fs.writeFileSync(output, Buffer.from(data, 'base64'));
  console.log(`PDF → ${output} (${(fs.statSync(output).size / 1048576).toFixed(1)} MB, ${count} pages)`);
}
ws.close();
chrome.kill(); await sleep(600); try { chrome.kill('SIGKILL'); } catch { /* gone */ }
try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* busy */ }
