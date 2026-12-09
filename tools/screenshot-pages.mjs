// Full-page screenshots via headless Chrome + CDP (no dependencies; Node 22 WebSocket; uses the installed Google Chrome).
// Edit OUT + PAGES below, then: node tools/screenshot-pages.mjs [page-name …]
// Runs in a temporary profile; cookie dialogs are hidden or declined (never accepted); pages > 15000 px are split.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Default set = the before/after shots of the case study README (public pages only: the live site + its web.archive.org copy).
const OUT = process.env.OUT || path.join(import.meta.dirname, '../docs/case-study');
const BASE = '';
const VIEWPORT = process.argv.includes('--viewport'); // first screen only instead of the full page
const ONLY = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const BEFORE = 'https://web.archive.org/web/20251016215314if_/https://nobil-solar.de';
const PAGES = [
  ['before-home', `${BEFORE}/`, false, [1440, 375]],
  ['after-home', 'https://nobil-solar.de/', false, [1440, 375]],
];
const ALL_SIZES = { 375: [375, 812, true], 1440: [1440, 900, false] };
// Hide consent layers (nothing is accepted).
const HIDE_BANNER = `#usercentrics-root, #usercentrics-cmp-ui, #onetrust-consent-sdk, #CybotCookiebotDialog, #cmpwrapper, .cmp-root, [id*=cookie-banner], [class*=cookie-banner], [id*=consent], [class*=consent-banner] { display: none !important; } html, body { overflow: auto !important; }`;

fs.mkdirSync(OUT, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-shots-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    target = (await (await fetch('http://127.0.0.1:9333/json')).json()).find((t) => t.type === 'page');
  } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
const events = [];
ws.addEventListener('message', ({ data }) => {
  const msg = JSON.parse(data);
  if (msg.id && pending.has(msg.id)) pending.get(msg.id)(msg), pending.delete(msg.id);
  else if (msg.method) events.push(msg.method);
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

await send('Page.enable');
for (const [name, url, keepBanner, sizes] of PAGES.filter(([n]) => !ONLY.length || ONLY.includes(n))) {
  for (const [w, h, mobile] of sizes.map((x) => ALL_SIZES[x])) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
    await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
    events.length = 0;
    await send('Page.navigate', { url: BASE + url });
    for (let i = 0; i < 200 && !events.includes('Page.loadEventFired'); i++) await sleep(100);
    if (!keepBanner) await evaluate(`document.head.insertAdjacentHTML('beforeend', '<style>${HIDE_BANNER}</style>')`);
    await evaluate(`(() => { for (const el of document.querySelectorAll('body *')) { const cs = getComputedStyle(el); if (cs.position !== 'fixed') continue; const r = el.getBoundingClientRect(); const t = el.innerText || ''; if ((/cookie|datenschutzeinstellungen|einwilligung/i.test(t) && r.height > 150) || (!t.trim() && r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.9)) el.style.setProperty('display', 'none', 'important'); } document.documentElement.style.overflow = 'auto'; document.body.style.overflow = 'auto'; })()`);
    // Decline non-essential cookies where a consent dialog blocks the page (most privacy-preserving choice).
    await evaluate(`(async () => { const roots = [document]; for (const el of document.querySelectorAll('*')) if (el.shadowRoot) roots.push(el.shadowRoot); const btns = roots.flatMap(r => [...r.querySelectorAll('button, a[role=button], a')]); const pick = (re) => btns.find(b => re.test((b.innerText || b.textContent || '').trim())); const b = pick(/^(ich lehne ab|alle ablehnen|ablehnen|nur (notwendige|essenzielle).*)$/i) || pick(/^speichern$/i); if (b) { b.click(); await new Promise(r => setTimeout(r, 1500)); } })()`);
    // Scroll through the page so lazy images and scroll-triggered reveals run, then back to top.
    await evaluate(`(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); await new Promise(r => setTimeout(r, 1200)); })()`);
    await evaluate(`(async () => { const all = [...document.querySelectorAll('*')].filter(e => !e.children.length || e.tagName === 'BUTTON'); const t = (e) => (e.textContent || '').trim(); const b = all.find(e => /^(ich lehne ab|alle ablehnen|ablehnen)$/i.test(t(e))) || all.find(e => /^speichern$/i.test(t(e)) && e.closest('[class*=brlbs], [id*=BorlabsCookie], [role=dialog]')); if (b) { b.click(); await new Promise(r => setTimeout(r, 1500)); } })()`);
    let height = VIEWPORT ? h : await evaluate('document.documentElement.scrollHeight');
    if (!VIEWPORT && height <= h) { await sleep(4000); height = await evaluate('Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)'); }
    const parts = [];
    for (let y = 0, k = 1; y < height; y += 15000, k++) {
      const { data } = await send('Page.captureScreenshot', {
        format: 'png', captureBeyondViewport: true, clip: { x: 0, y, width: w, height: Math.min(15000, height - y), scale: 1 },
      });
      const file = path.join(OUT, `${name}-${w}${k > 1 ? '-part' + k : ''}.png`);
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
      parts.push(path.basename(file));
    }
    const file = path.join(OUT, parts[0]);
    console.log(`${parts.join(' + ')}  ${w}×${height}`);
  }
}
ws.close();
chrome.kill(); await sleep(1000); try { chrome.kill("SIGKILL"); } catch {}
await sleep(1500);
try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
