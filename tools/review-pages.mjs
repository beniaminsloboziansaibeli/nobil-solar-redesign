// Full-site review of the prototype (task 3.9, reusable for 5.2): headless Chrome via CDP, every final page at 375 / 768 / 1920 / 2560 /
// 1440 px (+ 375 with prefers-reduced-motion). Needs the dev server (npm run dev). Run: node tools/review-pages.mjs [page …]
// Checks: console errors / exceptions, failed requests, horizontal overflow (+ the widest culprits), h1 count, heading
// order, images without alt / size, controls without a name, form fields without a label, duplicate ids, dead internal
// links, content hidden after scrolling (reveals), LCP / CLS and transferred bytes per type.
// Output: JSON in the scratch dir given as OUT env (default: os tmp) + a Markdown summary on stdout.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BASE = 'http://127.0.0.1:5173';
const OUT = process.env.OUT || fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-review-'));
const PAGES = [
  ['home', '/'], ['photovoltaik', '/photovoltaik/'], ['stromspeicher', '/stromspeicher/'], ['waermepumpe', '/warmepumpen/'],
  ['wallbox', '/wallbox/'], ['klima', '/klimaange/'], ['ems', '/energiemanagement/'], ['pv-muenchen', '/photovoltaik-munchen/'],
  ['wp-muenchen', '/muenchen-waermepumpen/'], ['uber-uns', '/uber-uns/'], ['kontakt', '/kontakt/'],
  ['vielen-dank', '/vielen-dank/'], ['projects', '/projects/'], ['project', '/project/bobingen/'],
  ['project-sachsen', '/project/sachsen/'], ['blog', '/blog/'], ['artikel', '/blog/photovoltaik-mit-oder-ohne-speicher/'],
  ['artikel-2', '/blog/solarenergie-vorteile-nachteile/'], ['quiz', '/quiz/'], ['404', '/404.html'],
  ['impressum', '/impressum/'], ['datenschutz', '/datenschutzerklarung/'], ['notstrom', '/notstrom/'],
];
const RUNS = [[375, 812, true, false], [768, 1024, true, false], [1440, 900, false, false], [1920, 1080, false, false], [2560, 1440, false, false], [375, 812, true, true]]; // 1920 + 2560: wide screens (3c.2)
const ONLY = process.argv.slice(2);

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-review-chrome-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=9334', `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = (await (await fetch('http://127.0.0.1:9334/json')).json()).find((t) => t.type === 'page'); } catch { /* starting */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let seq = 0;
const pending = new Map();
let log = [];
ws.addEventListener('message', ({ data }) => {
  const m = JSON.parse(data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  log.push(m);
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const n = ++seq;
  pending.set(n, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: n, method, params }));
});
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

await Promise.all(['Page.enable', 'Runtime.enable', 'Log.enable', 'Network.enable'].map((m) => send(m)));
await send('Network.setCacheDisabled', { cacheDisabled: true });

// collected in the page after load + a full scroll
const AUDIT = `(async () => {
  const lcp = [], shifts = [];
  new PerformanceObserver((l) => lcp.push(...l.getEntries())).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => shifts.push(...l.getEntries())).observe({ type: 'layout-shift', buffered: true });
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); }
  await new Promise((r) => setTimeout(r, 900));
  const W = innerWidth;
  const visible = (e) => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && !e.closest('[hidden]'); };
  const wide = [...document.querySelectorAll('body *')].filter((e) => visible(e) && e.getBoundingClientRect().right > W + 1 && !e.closest('[data-lenis-prevent], .table-wrap, .cards, .slider, .kb-bar'))
    .map((e) => (e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\\s+/).join('.') : '') + ' → ' + Math.round(e.getBoundingClientRect().right))).slice(0, 6);
  const heads = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(visible).map((h) => +h.tagName[1]);
  const skips = []; heads.forEach((l, i) => { if (i && l > heads[i - 1] + 1) skips.push('h' + heads[i - 1] + '→h' + l); });
  const name = (e) => (e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') && document.getElementById(e.getAttribute('aria-labelledby'))?.textContent || e.textContent || e.title || e.querySelector('img[alt]')?.alt || '').trim();
  const unnamed = [...document.querySelectorAll('a[href], button')].filter((e) => visible(e) && !name(e)).map((e) => e.outerHTML.slice(0, 90));
  const unlabeled = [...document.querySelectorAll('input:not([type=hidden]), select, textarea')].filter((e) => !(e.labels && e.labels.length) && !e.getAttribute('aria-label') && !e.closest('[hidden]')).map((e) => e.name || e.id);
  const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); const dupIds = [...new Set(ids.filter((v, i) => ids.indexOf(v) !== i))];
  const imgs = [...document.querySelectorAll('img')];
  const noAlt = imgs.filter((i) => !i.hasAttribute('alt')).map((i) => i.src.split('/').pop());
  const noSize = imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.src.split('/').pop());
  const hiddenReveal = [...document.querySelectorAll('[data-reveal]')].filter((e) => !e.closest('[hidden]') && getComputedStyle(e).opacity === '0').length;
  const links = [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => h.startsWith('/') && !h.startsWith('//')))];
  const res = performance.getEntriesByType('resource'); const nav = performance.getEntriesByType('navigation')[0];
  const kb = (f) => Math.round(res.filter(f).reduce((s, r) => s + (r.encodedBodySize || 0), 0) / 1024);
  return {
    h1: document.querySelectorAll('h1').length, skips, unnamed, unlabeled, dupIds, noAlt, noSize, wide, hiddenReveal, links,
    scrollW: document.documentElement.scrollWidth, W,
    lcp: Math.round(lcp.at(-1)?.startTime || 0), lcpEl: lcp.at(-1)?.element?.tagName || '',
    cls: +shifts.filter((s) => !s.hadRecentInput).reduce((s, e) => s + e.value, 0).toFixed(3),
    kb: { html: Math.round((nav?.encodedBodySize || 0) / 1024), js: kb((r) => /\\.js/.test(r.name)), css: kb((r) => /\\.css/.test(r.name)), img: kb((r) => /\\.(avif|webp|png|jpe?g|svg)/.test(r.name)), font: kb((r) => /\\.woff2/.test(r.name)), video: kb((r) => /\\.mp4/.test(r.name)) },
  };
})()`;

const results = [];
for (const [name, url] of PAGES.filter(([n]) => !ONLY.length || ONLY.includes(n))) {
  for (const [w, h, mobile, calm] of RUNS) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: calm ? 'reduce' : 'no-preference' }] });
    log = [];
    await send('Page.navigate', { url: BASE + url });
    for (let i = 0; i < 150 && !log.some((m) => m.method === 'Page.loadEventFired'); i++) await sleep(100);
    await sleep(600);
    const a = await evaluate(AUDIT);
    const errors = [
      ...log.filter((m) => m.method === 'Runtime.exceptionThrown').map((m) => m.params.exceptionDetails.exception?.description?.split('\n')[0] || m.params.exceptionDetails.text),
      ...log.filter((m) => m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)).map((m) => m.params.args.map((x) => x.value ?? x.description).join(' ')),
      ...log.filter((m) => m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/__reload/.test(m.params.entry.url || '')).map((m) => m.params.entry.text + ' ' + (m.params.entry.url || '')),
    ];
    const failed = log.filter((m) => m.method === 'Network.responseReceived' && m.params.response.status >= 400).map((m) => m.params.response.status + ' ' + m.params.response.url);
    results.push({ name, url, w, calm, errors, failed, ...a });
  }
}

// dead internal links (once per URL)
const allLinks = [...new Set(results.flatMap((r) => r.links))].map((l) => l.split('#')[0]).filter(Boolean);
const dead = [];
for (const l of [...new Set(allLinks)]) {
  const res = await fetch(BASE + l).catch(() => ({ status: 0 }));
  if (res.status >= 400 || res.status === 0) dead.push(`${l} (${res.status})`);
}

ws.close();
chrome.kill();
fs.writeFileSync(path.join(OUT, 'review.json'), JSON.stringify({ results, dead }, null, 1));

// ---------- summary ----------
const row = (r) => {
  const issues = [];
  if (r.errors.length) issues.push(`errors: ${r.errors.join(' | ')}`);
  if (r.failed.length) issues.push(`failed: ${r.failed.join(' | ')}`);
  if (r.scrollW > r.W) issues.push(`h-scroll ${r.scrollW}px: ${r.wide.join(', ')}`);
  if (r.h1 !== 1) issues.push(`h1 ×${r.h1}`);
  if (r.skips.length) issues.push(`heading skips ${[...new Set(r.skips)].join(' ')}`);
  if (r.unnamed.length) issues.push(`unnamed controls ${r.unnamed.length}: ${r.unnamed.slice(0, 2).join(' ')}`);
  if (r.unlabeled.length) issues.push(`unlabeled fields: ${r.unlabeled.join(', ')}`);
  if (r.dupIds.length) issues.push(`duplicate ids: ${r.dupIds.join(', ')}`);
  if (r.noAlt.length) issues.push(`img without alt: ${r.noAlt.join(', ')}`);
  if (r.noSize.length) issues.push(`img without size: ${r.noSize.slice(0, 3).join(', ')}`);
  if (r.hiddenReveal) issues.push(`${r.hiddenReveal} reveal(s) still hidden`);
  if (r.cls >= 0.05) issues.push(`CLS ${r.cls}`);
  return `| ${r.name} | ${r.w}${r.calm ? ' RM' : ''} | ${r.lcp} (${r.lcpEl}) | ${r.cls} | ${r.kb.js}/${r.kb.css}/${r.kb.img}/${r.kb.font}${r.kb.video ? '/' + r.kb.video + 'v' : ''} | ${issues.join('<br>') || '✓'} |`;
};
console.log(`| Page | Width | LCP ms | CLS | KB js/css/img/font | Issues |\n|---|---|---|---|---|---|\n${results.map(row).join('\n')}`);
console.log(`\nDead internal links: ${dead.length ? dead.join(', ') : 'none'}\nJSON: ${path.join(OUT, 'review.json')}`);
