// Cross-browser page check (task 5.1, reusable for staging 5.4): every page × engine/device (Playwright Chromium / Firefox /
// WebKit with iPhone, iPad, Pixel emulation, + the installed Google Chrome and Firefox): console errors, failed requests,
// horizontal overflow, reveals left hidden, Geist loaded, h1 count, full-page JPEG per page.
// Playwright is NOT a project dependency: install it once outside the repo and point PW_DIR at it:
//   mkdir ~/pw && cd ~/pw && npm i playwright@1.56.1 && npx playwright install chromium firefox webkit
//   PW_DIR=~/pw BASE=http://nobil-local.local OUT=/tmp/qa/ node tools/qa/pages.mjs [config …]
// WebKit full-page shots resize the viewport (vh/svh layouts look different) — judge layout from viewport shots, not those.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

const pw = createRequire(path.join(process.env.PW_DIR || '', '/'))('playwright');
const { chromium, firefox, webkit, devices, _bidiFirefox } = pw;
const BASE = process.env.BASE || 'http://nobil-local.local';
const OUT = process.env.OUT || path.join(os.tmpdir(), 'nobil-cross-browser/');
fs.mkdirSync(OUT, { recursive: true });
const PAGES = [
  '/', '/photovoltaik/', '/stromspeicher/', '/warmepumpen/', '/wallbox/', '/klimaange/', '/energiemanagement/',
  '/photovoltaik-munchen/', '/muenchen-waermepumpen/', '/uber-uns/', '/kontakt/', '/vielen-dank/', '/projects/',
  '/project/bobingen/', '/blog/', '/blog/photovoltaik-mit-oder-ohne-speicher/', '/quiz/', '/impressum/',
  '/datenschutzerklarung/', '/gibt-es-nicht/',
];
const CONFIGS = {
  'ffreal-1440': [_bidiFirefox, { viewport: { width: 1440, height: 900 } }, { executablePath: '/Applications/Firefox.app/Contents/MacOS/firefox' }],
  'ffreal-375': [_bidiFirefox, { viewport: { width: 375, height: 812 } }, { executablePath: '/Applications/Firefox.app/Contents/MacOS/firefox' }],
  'chrome-1440': [chromium, { viewport: { width: 1440, height: 900 } }],
  'chrome-android': [chromium, devices['Pixel 7']],
  'chromereal-1440': [chromium, { viewport: { width: 1440, height: 900 } }, { channel: 'chrome' }],
  'chromereal-375': [chromium, { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true }, { channel: 'chrome' }],
  'chrome-768': [chromium, { viewport: { width: 768, height: 1024 }, hasTouch: true }],
  'firefox-1440': [firefox, { viewport: { width: 1440, height: 900 } }],
  'firefox-768': [firefox, { viewport: { width: 768, height: 1024 } }],
  'firefox-375': [firefox, { viewport: { width: 375, height: 812 } }],
  'safari-1440': [webkit, { viewport: { width: 1440, height: 900 } }],
  'safari-ipad': [webkit, devices['iPad (gen 7)']],
  'safari-iphone': [webkit, devices['iPhone 14']],
  'safari-iphone-rm': [webkit, { ...devices['iPhone 14'], reducedMotion: 'reduce' }],
  'firefox-375-rm': [firefox, { viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' }],
};
const only = process.argv.slice(2);
const results = [];
for (const [name, [engine, opts, launch]] of Object.entries(CONFIGS)) {
  if (only.length && !only.includes(name)) continue;
  const browser = await engine.launch(launch);
  console.log('#', name, browser.version());
  for (const p of PAGES) {
    const ctx = await browser.newContext({ ...opts, ignoreHTTPSErrors: true });
    const page = await ctx.newPage();
    const errors = [];
    const failed = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    page.on('pageerror', (e) => errors.push('EXC ' + String(e.message).slice(0, 200)));
    page.on('requestfailed', (r) => failed.push(r.url().slice(0, 120) + ' ' + (r.failure()?.errorText || '')));
    page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('gibt-es-nicht')) failed.push(r.status() + ' ' + r.url().slice(0, 120)); });
    let res = {};
    try {
      await page.goto(BASE + p, { waitUntil: 'load', timeout: 45000 });
      await page.waitForTimeout(600);
      res = await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
        scrollTo(0, document.documentElement.scrollHeight); await new Promise((r) => setTimeout(r, 900));
        const W = document.documentElement.clientWidth;
        const visible = (e) => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && !e.closest('[hidden]'); };
        const wide = [...document.querySelectorAll('body *')].filter((e) => visible(e) && e.getBoundingClientRect().right > W + 1 && !e.closest('[data-lenis-prevent], .table-wrap, .cards, .slider, .kb-bar, dialog:not([open])'))
          .map((e) => e.tagName.toLowerCase() + '.' + String(e.className).trim().split(/\s+/).slice(0, 2).join('.') + '→' + Math.round(e.getBoundingClientRect().right)).slice(0, 4);
        const hiddenReveal = [...document.querySelectorAll('[data-reveal]')].filter((e) => !e.closest('[hidden]') && getComputedStyle(e).opacity === '0').length;
        await document.fonts.ready;
        const geist = [...document.fonts].filter((f) => f.family.replace(/"/g, '') === 'Geist' && f.status === 'loaded').length;
        return {
          scrollW: document.documentElement.scrollWidth, W, wide, hiddenReveal, geist,
          bodyFont: getComputedStyle(document.body).fontFamily.split(',')[0],
          h1: document.querySelectorAll('h1').length,
          consentBanner: !!document.querySelector('.consent:not([hidden])'),
        };
      });
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(300);
      const slug = p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_');
      await page.screenshot({ path: `${OUT}${name}__${slug}.jpg`, fullPage: true, type: 'jpeg', quality: 45, timeout: 60000 }).catch((e) => errors.push('SHOT ' + e.message.slice(0, 80)));
    } catch (e) { errors.push('NAV ' + e.message.slice(0, 150)); }
    results.push({ config: name, page: p, errors, failed: [...new Set(failed)], ...res });
    const flag = errors.length || failed.length || (res.scrollW > res.W) || res.hiddenReveal || !res.geist;
    console.log(`${flag ? '✗' : '✓'} ${name} ${p} ${flag ? JSON.stringify({ errors, failed, overflow: res.scrollW - res.W, wide: res.wide, hidden: res.hiddenReveal, geist: res.geist }) : ''}`);
    await ctx.close();
  }
  await browser.close();
}
fs.writeFileSync(OUT + 'results.json', JSON.stringify(results, null, 1));
