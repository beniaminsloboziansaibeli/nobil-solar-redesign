// Consent audit (task 4.8, reusable for staging 5.4 / launch 5.5): headless Chrome via CDP, every page type without consent
// and with „Alle akzeptieren", listing every request to another host (iframes included), the cookies and the browser storage
// keys. Extra steps: a YouTube facade click and the WhatsApp button hover (without consent), and revoking consent after
// reCAPTCHA was loaded (expects a reload and no Google request afterwards). reCAPTCHA only loads when CF7 has keys.
// Run: BASE=http://nobil-local.local node tools/consent-audit.mjs [path …]   → Markdown on stdout, JSON in OUT (default: os tmp)
// Staging: AUTH=user:password (folder protection) — answered only for BASE's own host, never sent to other hosts.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BASE = process.env.BASE || 'http://nobil-local.local';
const OUT = process.env.OUT || fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-consent-'));
const HOST = new URL(BASE).host;
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : [
  '/', '/photovoltaik/', '/stromspeicher/', '/warmepumpen/', '/wallbox/', '/klimaange/', '/energiemanagement/',
  '/photovoltaik-munchen/', '/muenchen-waermepumpen/', '/uber-uns/', '/kontakt/', '/vielen-dank/', '/projects/',
  '/project/bobingen/', '/blog/', '/blog/photovoltaik-mit-oder-ohne-speicher/', '/quiz/', '/impressum/',
  '/datenschutzerklarung/', '/gibt-es-nicht/',
];

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nobil-consent-chrome-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=9335', `--user-data-dir=${profile}`, '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = (await (await fetch('http://127.0.0.1:9335/json')).json()).find((t) => t.type === 'page'); } catch { /* starting */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let seq = 0;
const pending = new Map();
let requests = [];
let errors = [];
let loads = 0;
const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
  const n = ++seq;
  pending.set(n, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: n, method, params, ...(sessionId && { sessionId }) }));
});
ws.addEventListener('message', ({ data }) => {
  const m = JSON.parse(data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  if (m.method === 'Network.requestWillBeSent') requests.push(m.params.request.url);
  if (m.method === 'Fetch.requestPaused') send('Fetch.continueRequest', { requestId: m.params.requestId }).catch(() => {});
  if (m.method === 'Fetch.authRequired') { // only BASE's host is intercepted (pattern below), so the password goes nowhere else
    const [username, ...rest] = (process.env.AUTH || '').split(':');
    send('Fetch.continueWithAuth', { requestId: m.params.requestId, authChallengeResponse: { response: 'ProvideCredentials', username, password: rest.join(':') } }).catch(() => {});
  }
  if (m.method === 'Page.loadEventFired') loads++;
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`${m.params.entry.text} ${m.params.entry.url || ''}`.trim());
  if (m.method === 'Target.attachedToTarget') { // iframes (YouTube) run in their own process
    const s = m.params.sessionId;
    send('Network.enable', {}, s).then(() => send('Runtime.runIfWaitingForDebugger', {}, s)).catch(() => {});
  }
});
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

await Promise.all(['Page.enable', 'Runtime.enable', 'Log.enable', 'Network.enable'].map((m) => send(m)));
if (process.env.AUTH) await send('Fetch.enable', { handleAuthRequests: true, patterns: [{ urlPattern: `${new URL(BASE).origin}/*` }] });
await send('Network.setCacheDisabled', { cacheDisabled: true });
await send('Emulation.setFocusEmulationEnabled', { enabled: true }); // focusin fires in headless too (module form)
await send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: true, flatten: true });
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

const external = () => [...new Set(requests.filter((u) => /^https?:/.test(u) && new URL(u).host !== HOST).map((u) => u.split('?')[0]))];
const reset = async () => {
  // leave the page first: a running Google tag rewrites its cookies on unload (would show up as „cookie without consent")
  await send('Page.navigate', { url: 'about:blank' });
  await sleep(300);
  await send('Network.clearBrowserCookies');
  await send('Storage.clearDataForOrigin', { origin: new URL(BASE).origin, storageTypes: 'all' });
};
const goto = async (url) => {
  const before = loads;
  await send('Page.navigate', { url });
  for (let i = 0; i < 100 && loads === before; i++) await sleep(100);
  await sleep(400);
};
const SCROLL = `(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.7) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } })()`;
const state = async () => ({
  cookies: (await send('Network.getAllCookies')).cookies.map((c) => `${c.name} (${c.domain})`),
  storage: await evaluate('[...Object.keys(localStorage).map((k) => "local:" + k), ...Object.keys(sessionStorage).map((k) => "session:" + k)]'),
});
const CONSENT = (spam) => `localStorage.setItem('nobil-consent', JSON.stringify({ v: 2, spam: ${spam}, stats: false, at: new Date().toISOString() }))`;

const results = [];
for (const p of PAGES) {
  const url = BASE + p;
  const row = { page: p };
  // 1) no choice yet: banner open, nothing optional may load
  await reset(); requests = []; errors = [];
  await goto(url);
  await evaluate(SCROLL); await sleep(1200);
  row.none = { external: external(), banner: await evaluate('!document.getElementById("consent")?.hidden'), ...(await state()), errors };
  // 2) „Alle akzeptieren" (same as the banner button) + focus a form field (module form fetches reCAPTCHA then)
  requests = []; errors = [];
  await evaluate('document.querySelector(\'#consent [data-consent="all"]\')?.click()');
  await goto(url);
  await evaluate(SCROLL);
  row.hasForm = await evaluate('(() => { const f = document.querySelector("form[data-recaptcha] input:not([type=hidden]), form[data-recaptcha] select"); if (f) f.focus(); return Boolean(f); })()');
  await sleep(2500);
  row.all = { external: external(), banner: await evaluate('!document.getElementById("consent")?.hidden'), ...(await state()), errors };
  results.push(row);
  process.stderr.write(`${p} `);
}

// extra steps (without consent)
const extra = {};
await reset(); await goto(`${BASE}/`); await evaluate(CONSENT(false)); await goto(`${BASE}/`);
requests = [];
await evaluate('(() => { const a = document.querySelector(".site-whatsapp a, .ht-ctc, #ht-ctc-chat"); a?.dispatchEvent(new MouseEvent("mouseover", { bubbles: true })); a?.focus(); return Boolean(a); })()');
await sleep(1500);
extra.whatsappHover = external();
requests = [];
extra.ytFound = await evaluate('(() => { const a = document.querySelector("a[data-yt]"); a?.scrollIntoView(); a?.click(); return Boolean(a); })()');
await sleep(3500);
extra.ytClick = external().slice(0, 12);
extra.ytHosts = [...new Set(external().map((u) => new URL(u).host))];

// revoke after reCAPTCHA was loaded (Kontakt)
await reset(); await goto(`${BASE}/kontakt/`); await evaluate(CONSENT(true)); await goto(`${BASE}/kontakt/`);
await evaluate('document.querySelector("form[data-recaptcha] input:not([type=hidden])")?.focus()'); await sleep(2500);
extra.revokeScriptBefore = await evaluate('Boolean(document.querySelector(\'script[src*="recaptcha/api.js"]\'))');
const loadsBefore = loads;
await evaluate('(() => { window.nobilConsent.open(); const b = document.querySelector("[data-consent-spam]"); b.checked = false; document.querySelector(\'#consent-dialog [data-consent="save"]\').click(); })()');
for (let i = 0; i < 50 && loads === loadsBefore; i++) await sleep(100);
await sleep(800);
requests = [];
extra.revokeReloaded = loads > loadsBefore;
extra.revokeScriptAfter = await evaluate('Boolean(document.querySelector(\'script[src*="recaptcha/api.js"]\'))');
await evaluate('document.querySelector("form[data-recaptcha] input:not([type=hidden])")?.focus()'); await sleep(1500);
extra.revokeExternalAfter = external();
extra.revokeAltShown = await evaluate('!document.querySelector("[data-form-alt]")?.hidden');
extra.revokeStored = await evaluate('localStorage.getItem("nobil-consent")');

fs.writeFileSync(path.join(OUT, 'consent-audit.json'), JSON.stringify({ base: BASE, results, extra }, null, 2));
const list = (a) => (a.length ? a.join('<br>') : '–');
console.log(`\n# Consent audit — ${BASE} (${new Date().toISOString().slice(0, 10)})\n`);
console.log('| Page | Without consent: external | Cookies / storage | With consent: external | Cookies / storage | Errors |');
console.log('|---|---|---|---|---|---|');
for (const r of results) {
  console.log(`| ${r.page} | ${list(r.none.external)} | ${list([...r.none.cookies, ...r.none.storage])} | ${list(r.all.external)}${r.hasForm ? ' (form focused)' : ''} | ${list([...r.all.cookies, ...r.all.storage])} | ${[...r.none.errors, ...r.all.errors].length || '–'} |`);
}
console.log('\n```json\n' + JSON.stringify(extra, null, 2) + '\n```');
console.log(`\nJSON: ${path.join(OUT, 'consent-audit.json')}`);
ws.close();
chrome.kill();
