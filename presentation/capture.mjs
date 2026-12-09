// Screenshots of the prototype for the design-concept deck (headless Chrome via CDP, WebGL on for the 3D house).
// Needs the dev server (npm run dev). Run: node presentation/capture.mjs [shot-name …]  → presentation/shots/*.jpg
// Each shot: [name, url, viewport, mode, opts]. viewport 'd' = 1440×900 @2x, 'm' = 375×812 @2x (touch).
// mode: 'top' (first screen), 'el' (one element, header hidden), 'full' (whole page @1x), 'stop' (energy-flow stop centred,
// stage only), 'view' (element scrolled to `block`, whole viewport).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = 'http://127.0.0.1:5173';
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'shots');
const ONLY = process.argv.slice(2);
const VP = { d: [1440, 900, 2, false], m: [375, 812, 2, true], dl: [1440, 900, 1, false], ml: [375, 812, 1, true] };
const NO_HEADER = '.site-header{visibility:hidden!important}';

const SHOTS = [
  // Home
  ['home-hero', '/', 'd', 'top'],
  ['home-explorer', '/', 'd', 'el', { sel: '#leistungen', wait: 5000 }],
  ['home-explorer-pick', '/', 'd', 'el', { sel: '#leistungen', wait: 5000, click: '.explorer__spot[data-switch="wp"]' }],
  ['home-ablauf', '/', 'd', 'el', { sel: '#ablauf' }],
  ['home-kunden', '/', 'd', 'el', { sel: '#kunden', wait: 2500 }],
  ['home-region', '/', 'd', 'el', { sel: '#region', wait: 2500 }],
  ['home-zahlen', '/', 'd', 'el', { sel: '#zahlen' }],
  ['home-quiz', '/', 'd', 'el', { sel: '#quiz' }],
  ['home-faq', '/', 'd', 'el', { sel: '#faq' }],
  ['home-full', '/', 'dl', 'full'],
  ['m-home', '/', 'm', 'top'],
  ['m-home-explorer', '/', 'm', 'view', { sel: '#leistungen', block: 'start' }],
  ['m-home-region', '/', 'm', 'view', { sel: '#region', block: 'start' }],
  ['m-home-full', '/', 'ml', 'full'],
  // Photovoltaik — one day with the system (3D house)
  ['pv-hero', '/photovoltaik/', 'd', 'top'],
  ['pv-ef-1', '/photovoltaik/', 'd', 'stop', { stop: 0 }],
  ['pv-ef-2', '/photovoltaik/', 'd', 'stop', { stop: 1 }],
  ['pv-ef-3', '/photovoltaik/', 'd', 'stop', { stop: 2 }],
  ['pv-ef-4', '/photovoltaik/', 'd', 'stop', { stop: 3 }],
  ['pv-ef-view', '/photovoltaik/', 'd', 'view', { sel: '[data-ef-step]', block: 'center', wait: 5000 }],
  ['pv-vorteile', '/photovoltaik/', 'd', 'el', { sel: '#vorteile' }],
  ['m-pv', '/photovoltaik/', 'm', 'top'],
  ['m-pv-ef', '/photovoltaik/', 'm', 'view', { sel: '#energiefluss .ef__stage, #energiefluss', block: 'start', wait: 3000 }],
  // Other service pages — own stage each
  ['speicher-ef', '/stromspeicher/', 'd', 'view', { sel: '[data-ef-step]:nth-child(2)', block: 'center', wait: 3000 }],
  ['wp-ef', '/warmepumpen/', 'd', 'view', { sel: '[data-ef-step]:nth-child(3)', block: 'center', wait: 5000 }],
  ['wallbox-ef', '/wallbox/', 'd', 'view', { sel: '[data-ef-step]:nth-child(2)', block: 'center', wait: 3000 }],
  ['klima-ef', '/klimaange/', 'd', 'view', { sel: '[data-ef-step]:nth-child(2)', block: 'center', wait: 3000 }],
  ['ems-ef', '/energiemanagement/', 'd', 'view', { sel: '[data-ef-step]:nth-child(2)', block: 'center', wait: 3000 }],
  ['speicher-hero', '/stromspeicher/', 'd', 'top'],
  ['wp-hero', '/warmepumpen/', 'd', 'top'],
  ['ems-hero', '/energiemanagement/', 'd', 'top'],
  ['m-speicher', '/stromspeicher/', 'm', 'top'],
  ['m-wp', '/warmepumpen/', 'm', 'top'],
  ['m-wallbox', '/wallbox/', 'm', 'top'],
  ['m-klima', '/klimaange/', 'm', 'top'],
  ['m-ems', '/energiemanagement/', 'm', 'top'],
  ['pvm-vorort', '/photovoltaik-munchen/', 'd', 'el', { sel: '#vor-ort', wait: 1500 }],
  // Über uns, Kontakt, Projekte, Ratgeber, Quiz, 404, Danke
  ['about-hero', '/uber-uns/', 'd', 'top'],
  ['about-team', '/uber-uns/', 'd', 'el', { sel: '#team' }],
  ['about-qualitaet', '/uber-uns/', 'd', 'el', { sel: '#qualitaet' }],
  ['kontakt', '/kontakt/', 'd', 'top'],
  ['kontakt-full', '/kontakt/', 'dl', 'full'],
  ['projects', '/projects/', 'd', 'top', { wait: 2500 }],
  ['projects-list', '/projects/', 'd', 'el', { sel: '#alle-projekte', wait: 2500 }],
  ['project', '/project/bobingen/', 'd', 'top', { wait: 2000 }],
  ['blog', '/blog/', 'd', 'top', { wait: 3500 }],
  ['article', '/blog/photovoltaik-mit-oder-ohne-speicher/', 'd', 'top', { wait: 2500 }],
  ['quiz', '/quiz/', 'd', 'top'],
  ['404', '/404.html', 'd', 'top'],
  ['danke', '/vielen-dank/', 'd', 'top'],
  ['m-quiz', '/quiz/', 'm', 'top'],
  ['m-kontakt', '/kontakt/', 'm', 'top'],
  ['m-blog', '/blog/', 'm', 'top', { wait: 3000 }],
  ['m-projects', '/projects/', 'm', 'top', { wait: 2000 }],
  ['m-about', '/uber-uns/', 'm', 'top'],
  ['m-404', '/404.html', 'm', 'top'],
  // Styleguide pieces
  ['sg-buttons', '/styleguide.html', 'd', 'el', { sel: '#buttons' }],
  ['sg-form', '/styleguide.html', 'd', 'el', { sel: '#formular' }],
  ['sg-faq', '/styleguide.html', 'd', 'el', { sel: '#faq' }],
  ['sg-labels', '/styleguide.html', 'd', 'el', { sel: '#labels' }],
];

fs.mkdirSync(OUT, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-deck-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${process.env.PORT || 9335}`, `--user-data-dir=${profile}`, '--hide-scrollbars',
  ...(process.env.GL === 'soft' ? ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] : ['--use-angle=metal', '--enable-gpu']), '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required',
  'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = (await (await fetch(`http://127.0.0.1:${process.env.PORT || 9335}/json`)).json()).find((t) => t.type === 'page'); } catch { /* starting */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let seq = 0;
const pending = new Map();
const events = [];
const errors = [];
ws.addEventListener('message', ({ data }) => {
  const m = JSON.parse(data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  if (m.method) events.push(m.method);
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description?.split('\n')[0]);
});
const send = (method, params = {}) => new Promise((resolve, reject) => { if (process.env.DEBUG) console.error("→", method);
  const n = ++seq;
  pending.set(n, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: n, method, params }));
});
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
await Promise.all(['Page.enable', 'Runtime.enable'].map((m) => send(m)));

const shoot = async (name, clip) => {
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90, captureBeyondViewport: true, ...(clip ? { clip } : {}) });
  fs.writeFileSync(path.join(OUT, `${name}.jpg`), Buffer.from(data, 'base64'));
};

for (const [name, url, vp, mode, o = {}] of SHOTS.filter(([n]) => !ONLY.length || ONLY.includes(n))) {
  const [w, h, dpr, mobile] = VP[vp];
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  events.length = 0;
  await send('Page.navigate', { url: BASE + url });
  for (let i = 0; i < 200 && !events.includes('Page.loadEventFired'); i++) await sleep(100);
  await evaluate('document.fonts.ready.then(() => 1)');
  // run reveals + lazy loads once, then come back
  await evaluate(`(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .5) { scrollTo(0, y); await new Promise(r => setTimeout(r, 70)); } scrollTo(0, 0); await new Promise(r => setTimeout(r, 400)); })()`);
  if (mode !== 'top') await evaluate(`document.head.insertAdjacentHTML('beforeend', '<style>${mode === 'full' ? '' : NO_HEADER}</style>')`);

  if (mode === 'top') {
    await evaluate('scrollTo(0, 0)');
    await sleep(o.wait || 1800);
    await shoot(name, { x: 0, y: 0, width: w, height: h, scale: 1 });
  } else if (mode === 'full') {
    await sleep(1200);
    const height = await evaluate('document.documentElement.scrollHeight');
    await shoot(name, { x: 0, y: 0, width: w, height, scale: 1 });
  } else if (mode === 'el' || mode === 'view') {
    await evaluate(`document.querySelector(${JSON.stringify(o.sel)}).scrollIntoView({ block: ${JSON.stringify(o.block || 'start')}, behavior: 'instant' })`);
    await sleep(o.wait || 1500);
    if (o.click) await evaluate(`document.querySelector(${JSON.stringify(o.click)})?.click()`), await sleep(1500);
    if (mode === 'view') await shoot(name, { x: 0, y: await evaluate('scrollY'), width: w, height: h, scale: 1 });
    else {
      const r = await evaluate(`(() => { const r = document.querySelector(${JSON.stringify(o.sel)}).getBoundingClientRect(); return { x: 0, y: r.top + scrollY, width: innerWidth, height: r.height }; })()`);
      await shoot(name, { ...r, scale: 1 });
    }
  } else if (mode === 'stop') {
    await evaluate(`document.querySelectorAll('[data-ef-step]')[${o.stop}].scrollIntoView({ block: 'center', behavior: 'instant' })`);
    await sleep(o.wait || 4000);
    const r = await evaluate(`(() => { const r = document.querySelector('.ef__stage').getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, width: r.width, height: r.height }; })()`);
    await shoot(name, { ...r, scale: 1 });
  }
  console.log(`${name}${errors.length ? '  ⚠ ' + errors.splice(0).join(' | ') : ''}`);
}
ws.close();
chrome.kill(); await sleep(800); try { chrome.kill('SIGKILL'); } catch { /* gone */ }
try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* busy */ }
