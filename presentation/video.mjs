// Records the wow film for the deck: 16:9, 1920 × 1080, silent, German title cards between the scenes (~45 s).
// Needs the dev server (npm run dev). Run: node presentation/video.mjs → presentation/out/nobil-wow-film.mp4
// Scenes are recorded in real time with the Chrome screencast (GPU on, for the 3D house), then cut with ffmpeg.
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(DIR, '..');
const TMP = path.join(DIR, 'out', 'video');
const BASE = 'http://127.0.0.1:5173';
const FPS = 30, FADE = 0.45;
fs.rmSync(TMP, { recursive: true, force: true });
fs.mkdirSync(TMP, { recursive: true });

// ── title cards ──────────────────────────────────────────────────────────────────────────────────────────────────────
const CARDS = {
  open: { dur: 3, eyebrow: 'Designkonzept · nobil-solar.de', title: 'Das neue', logo: true },
  hero: { dur: 1.7, eyebrow: '01 · Startseite', title: 'Ein echter Kunde statt Stockfoto.' },
  explorer: { dur: 1.7, eyebrow: '02 · Leistungen', title: 'Sechs Leistungen. Ein Haus.' },
  region: { dur: 1.7, eyebrow: '03 · Region', title: 'Die Region leuchtet von Augsburg aus.' },
  day: { dur: 1.7, eyebrow: '04 · Photovoltaik', title: 'Ein Tag mit Ihrer Solaranlage.' },
  quiz: { dur: 1.7, eyebrow: '05 · Systemberechnung', title: 'Die erste Frage direkt auf der Seite.' },
  blog: { dur: 1.7, eyebrow: '06 · Ratgeber', title: 'Eine Zahl, die hängen bleibt.' },
  end: { dur: 3.4, eyebrow: 'Oktober 2026', title: 'Konzept & Design: Slobozian-Saibeli Beniamin', logo: true, end: true },
};
const font = (w) => `@font-face{font-family:Geist;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(DIR, `fonts/geist-${w}.woff2`)).toString('base64')}) format('woff2')}`;
const logo = pathToFileURL(path.join(ROOT, 'src/assets/brand/logo-on-dark.svg')).href;
const cardHtml = (c) => `<!doctype html><meta charset="utf-8"><style>${[300, 400, 500].map(font).join('')}${fs.readFileSync(path.join(DIR, 'deck.css'), 'utf8')}
body{padding:0!important;display:block!important;background:#17181B}</style>
<section class="slide slide--glow">
  <div class="glow" style="left:${c.logo ? 1078 - 380 : 1500 - 450}px;top:${c.logo ? (c.end ? 470 : 640) - 380 : 540 - 450}px;width:${c.logo ? 760 : 900}px;height:${c.logo ? 760 : 900}px;opacity:${c.logo ? 1 : .55}"></div>
  <div class="chrome"><span class="eyebrow">${c.eyebrow}</span></div>
  ${c.logo && !c.end ? `<p class="abs" style="left:128px;top:340px;font-size:110px;line-height:1;font-weight:300;letter-spacing:-.045em">${c.title}</p>
    <img class="abs" src="${logo}" style="left:120px;top:${640 - 217}px;height:250px">` : ''}
  ${c.end ? `<img class="abs" src="${logo}" style="left:${1078 - 810}px;top:${470 - 217}px;height:250px"><p class="abs lead" style="left:128px;top:760px;color:rgb(255 255 255/.8)">${c.title}</p>` : ''}
  ${!c.logo ? `<h2 class="abs h1" style="left:128px;top:420px;width:1500px">${c.title}</h2>` : ''}
</section>`;

// ── browser ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-film-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=9350', `--user-data-dir=${profile}`, '--hide-scrollbars', '--use-angle=metal',
  '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--allow-file-access-from-files', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = (await (await fetch('http://127.0.0.1:9350/json')).json()).find((t) => t.type === 'page'); } catch { /* starting */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let seq = 0;
const pending = new Map();
const events = [];
let onFrame = null;
ws.addEventListener('message', ({ data }) => {
  const m = JSON.parse(data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  if (m.method === 'Page.screencastFrame') { onFrame?.(m.params); return; }
  if (m.method) events.push(m.method);
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const n = ++seq;
  pending.set(n, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: n, method, params }));
});
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
const go = async (url) => {
  events.length = 0;
  await send('Page.navigate', { url });
  for (let i = 0; i < 200 && !events.includes('Page.loadEventFired'); i++) await sleep(100);
  await evaluate('document.fonts.ready.then(() => 1)');
};
await send('Page.enable');

// cards → PNG
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
for (const [name, c] of Object.entries(CARDS)) {
  const file = path.join(TMP, `card-${name}.html`);
  fs.writeFileSync(file, cardHtml(c));
  await go(pathToFileURL(file).href);
  await sleep(300);
  const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 1 } });
  fs.writeFileSync(path.join(TMP, `card-${name}.png`), Buffer.from(data, 'base64'));
}

// ── scenes (site at 1600 × 900, drawn at 1.2× = 1920 × 1080) ────────────────────────────────────────────────────────
const HELPERS = `window.__glide = (to, ms) => new Promise((done) => { const from = scrollY, t0 = performance.now();
  const ease = (x) => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  const step = (now) => { const k = Math.min(1, (now - t0) / ms); scrollTo(0, from + (to - from) * ease(k)); k < 1 ? requestAnimationFrame(step) : done(); };
  requestAnimationFrame(step); });
  window.__wait = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__top = (sel, off = 0) => document.querySelector(sel).getBoundingClientRect().top + scrollY + off;`;
const SCENES = [
  { name: 'hero', url: '/', prep: 'scrollTo(0, 0)', settle: 2500, dur: 5.6,
    run: 'await __wait(1700); await __glide(560, 2600);' },
  { name: 'explorer', url: '/', prep: 'scrollTo(0, __top("#leistungen", 40))', settle: 5000, dur: 7,
    run: `for (const id of ['wp', 'wb', 'sp']) { await __wait(1300); document.querySelector('.explorer__spot[data-switch="' + id + '"]').click(); } await __wait(1500);` },
  { name: 'region', url: '/', prep: 'scrollTo(0, __top("#region", -820))', settle: 1500, dur: 6,
    run: 'await __wait(400); await __glide(__top("#region"), 3400);' },
  { name: 'day', url: '/photovoltaik/', prep: 'scrollTo(0, __top("#energiefluss"))', settle: 4500, dur: 9.2,
    run: `const stops = [...document.querySelectorAll('[data-ef-step]')].map((s) => { const r = s.getBoundingClientRect(); return r.top + scrollY + r.height / 2 - innerHeight / 2; });
      await __glide(stops[0], 700); for (const y of stops.slice(1)) { await __wait(900); await __glide(y, 1300); } await __wait(700);` },
  { name: 'quiz', url: '/', prep: 'scrollTo(0, __top("#quiz", -30))', settle: 1500, dur: 6,
    run: `await __wait(700); for (const v of ['pv', 'battery', 'wallbox']) { document.querySelector('#quiz input[value="' + v + '"]').closest('label').click(); await __wait(550); }
      await __wait(700); document.querySelector('#quiz [data-quiz-next]').click(); await __wait(2000);` },
  { name: 'blog', url: '/blog/', prep: 'scrollTo(0, 0)', settle: 600, dur: 5.2,
    run: 'await __wait(2400); await __glide(520, 2000);' },
];

await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1.2, mobile: false });
for (const sc of SCENES) {
  await go(BASE + sc.url);
  await evaluate(`(async () => { ${HELPERS} for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .5) { scrollTo(0, y); await __wait(60); } ${sc.prep}; })()`);
  await sleep(sc.settle);
  const dir = path.join(TMP, sc.name);
  fs.mkdirSync(dir);
  const frames = [];
  onFrame = (p) => {
    const file = path.join(dir, `f${String(frames.length).padStart(4, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(p.data, 'base64'));
    frames.push([file, p.metadata.timestamp]);
    send('Page.screencastFrameAck', { sessionId: p.sessionId });
  };
  await send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
  await sleep(150);
  const t0 = Date.now() / 1000;
  const run = evaluate(`(async () => { ${sc.run} })()`);
  await sleep(sc.dur * 1000);
  await run;
  await send('Page.stopScreencast');
  onFrame = null;
  // frames → constant 30 fps clip of exactly sc.dur seconds
  const start = Math.max(frames[0][1], t0 - 0.05);
  const lines = ['ffconcat version 1.0'];
  frames.forEach(([file, ts], i) => {
    const next = i + 1 < frames.length ? frames[i + 1][1] : start + sc.dur;
    const d = Math.max(0, Math.min(next, start + sc.dur) - Math.max(ts, start));
    if (d > 0) lines.push(`file '${file}'`, `duration ${d.toFixed(4)}`);
  });
  lines.push(`file '${frames.at(-1)[0]}'`);
  fs.writeFileSync(path.join(dir, 'list.txt'), lines.join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'),
    '-vf', `fps=${FPS},scale=1920:1080:flags=lanczos,format=yuv420p`, '-t', String(sc.dur), '-c:v', 'libx264', '-crf', '16', '-preset', 'slow',
    path.join(TMP, `scene-${sc.name}.mp4`)]);
  console.log(`${sc.name}: ${frames.length} frames`);
}
ws.close();
chrome.kill(); await sleep(600); try { chrome.kill('SIGKILL'); } catch { /* gone */ }
try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* busy */ }

// ── cut: open → (card + scene)… → end, with cross-fades ─────────────────────────────────────────────────────────────
const parts = [['card-open', CARDS.open.dur]];
for (const sc of SCENES) parts.push([`card-${sc.name}`, CARDS[sc.name].dur], [`scene-${sc.name}`, sc.dur]);
parts.push(['card-end', CARDS.end.dur]);
const inputs = parts.flatMap(([n, d]) => (n.startsWith('card') ? ['-loop', '1', '-t', String(d), '-framerate', String(FPS), '-i', path.join(TMP, `${n}.png`)] : ['-i', path.join(TMP, `${n}.mp4`)]));
const chain = [];
parts.forEach((_, i) => chain.push(`[${i}:v]fps=${FPS},scale=1920:1080,format=yuv420p,setsar=1[v${i}]`));
let last = 'v0', offset = 0;
for (let i = 1; i < parts.length; i++) {
  offset += parts[i - 1][1] - FADE;
  chain.push(`[${last}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${offset.toFixed(3)}[x${i}]`);
  last = `x${i}`;
}
const out = path.join(DIR, 'out', 'nobil-wow-film.mp4');
execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', chain.join(';'), '-map', `[${last}]`,
  '-c:v', 'libx264', '-crf', '18', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
const total = parts.reduce((s, [, d]) => s + d, 0) - FADE * (parts.length - 1);
console.log(`film → ${out} (${total.toFixed(1)} s, ${(fs.statSync(out).size / 1048576).toFixed(1)} MB)`);
