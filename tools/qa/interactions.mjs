// Cross-browser interaction check (task 5.1): consent banner + footer dialog, mega menu / drawer, WhatsApp button, energy flow,
// accordion, switcher, YouTube facade, inline quiz, Kontakt form and /quiz/ sent end to end (→ /vielen-dank/; Mailpit locally,
// SEND=0 fills without sending — use that on staging/live). Setup as in pages.mjs:
//   PW_DIR=~/pw BASE=http://nobil-local.local OUT=/tmp/qa/ [SEND=0] [AUTH=user:pass] node tools/qa/interactions.mjs [config …]
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

const pw = createRequire(path.join(process.env.PW_DIR || '', '/'))('playwright');
const { chromium, firefox, webkit, devices, _bidiFirefox } = pw;
const BASE = process.env.BASE || 'http://nobil-local.local';
const OUT = process.env.OUT || path.join(os.tmpdir(), 'nobil-cross-browser-ui/');
const SEND = process.env.SEND !== '0';
fs.mkdirSync(OUT, { recursive: true });
const CONFIGS = {
  'ffreal-1440': [_bidiFirefox, { viewport: { width: 1440, height: 900 } }, { executablePath: '/Applications/Firefox.app/Contents/MacOS/firefox' }],
  'ffreal-375': [_bidiFirefox, { viewport: { width: 375, height: 812 } }, { executablePath: '/Applications/Firefox.app/Contents/MacOS/firefox' }],
  'chromereal-1440': [chromium, { viewport: { width: 1440, height: 900 } }, { channel: 'chrome' }],
  'chrome-1440': [chromium, { viewport: { width: 1440, height: 900 } }],
  'chrome-android': [chromium, devices['Pixel 7']],
  'firefox-1440': [firefox, { viewport: { width: 1440, height: 900 } }],
  'firefox-375': [firefox, { viewport: { width: 375, height: 812 } }],
  'safari-1440': [webkit, { viewport: { width: 1440, height: 900 } }],
  'safari-iphone': [webkit, devices['iPhone 14']],
  'safari-ipad': [webkit, devices['iPad (gen 7)']],
};
const only = process.argv.slice(2);
const table = {};

const check = async (name, cfg, page, fn) => {
  let res;
  try { res = await fn(); } catch (e) { res = 'FAIL ' + e.message.split('\n')[0].slice(0, 140); }
  if (res === true || res === undefined) res = 'ok';
  table[cfg][name] = res;
  console.log(`${String(res).startsWith('ok') ? '✓' : '✗'} ${cfg} ${name} ${res === 'ok' ? '' : res}`);
  if (!String(res).startsWith('ok')) await page.screenshot({ path: `${OUT}${cfg}__${name}.jpg`, type: 'jpeg', quality: 50 }).catch(() => {});
};
const expect = (cond, msg) => { if (!cond) throw new Error(msg); };

for (const [cfg, [engine, opts, launch]] of Object.entries(CONFIGS)) {
  if (only.length && !only.includes(cfg)) continue;
  table[cfg] = {};
  const browser = await engine.launch(launch);
  console.log('#', cfg, browser.version());
  // staging: AUTH=user:password (folder protection), sent only to BASE's origin
  const [username, ...rest] = (process.env.AUTH || '').split(':');
  const auth = process.env.AUTH ? { httpCredentials: { username, password: rest.join(':'), origin: new URL(BASE).origin } } : {};
  const ctx = await browser.newContext({ ...opts, ...auth });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 160)));
  page.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) errors.push(m.text().slice(0, 160)); });
  const touch = !!opts.hasTouch;
  const tap = (loc) => (touch ? loc.tap() : loc.click());

  await page.goto(BASE + '/photovoltaik/', { waitUntil: 'load' });
  await page.waitForTimeout(500);

  // consent: banner, „Nur notwendige", footer dialog
  await check('consent-banner', cfg, page, async () => {
    const banner = page.locator('#consent');
    await banner.waitFor({ state: 'visible', timeout: 5000 });
    await page.screenshot({ path: `${OUT}${cfg}__banner.jpg`, type: 'jpeg', quality: 50 });
    await tap(banner.locator('[data-consent="necessary"]'));
    await page.waitForTimeout(400);
    expect(await banner.isHidden(), 'banner still visible');
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(400);
    expect(await page.locator('#consent').isHidden(), 'banner back after reload');
  });
  await check('consent-dialog-footer', cfg, page, async () => {
    const btn = page.locator('.site-footer__consent');
    await btn.scrollIntoViewIfNeeded();
    await tap(btn);
    await page.waitForTimeout(400);
    expect(await page.locator('#consent-dialog').evaluate((d) => d.open), 'dialog not open');
    const spam = page.locator('#consent-dialog input[type=checkbox]:not([disabled])').first();
    expect(!(await spam.isChecked()), 'saved state wrong (spam checked)');
    await page.screenshot({ path: `${OUT}${cfg}__dialog.jpg`, type: 'jpeg', quality: 50 });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    expect(!(await page.locator('#consent-dialog').evaluate((d) => d.open)), 'Escape did not close');
  });

  // header: mega menu (desktop) or drawer (phone/tablet)
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(300);
  const megaVisible = await page.locator('[data-mega-toggle]').isVisible();
  if (megaVisible) {
    await check('mega-menu', cfg, page, async () => {
      const t = page.locator('[data-mega-toggle]');
      await tap(t);
      await page.waitForTimeout(500);
      expect((await t.getAttribute('aria-expanded')) === 'true', 'aria-expanded not true');
      expect(await page.locator('#mega-leistungen').isVisible(), 'mega not visible');
      await page.screenshot({ path: `${OUT}${cfg}__mega.jpg`, type: 'jpeg', quality: 50 });
      await page.keyboard.press('Escape');
      await page.waitForTimeout(400);
      expect((await t.getAttribute('aria-expanded')) === 'false', 'Escape did not close');
    });
  }
  const burger = page.locator('[data-drawer-open]');
  if (await burger.isVisible()) {
    await check('drawer', cfg, page, async () => {
      await tap(burger);
      await page.waitForTimeout(600);
      expect(await page.locator('#drawer').evaluate((d) => d.open), 'drawer not open');
      await page.screenshot({ path: `${OUT}${cfg}__drawer.jpg`, type: 'jpeg', quality: 50 });
      await tap(page.locator('[data-drawer-close]'));
      await page.waitForTimeout(600);
      expect(!(await page.locator('#drawer').evaluate((d) => d.open)), 'drawer did not close');
    });
  }

  // WhatsApp: hidden over the hero, visible after scrolling past it
  await check('whatsapp', cfg, page, async () => {
    const wa = page.locator('#ht-ctc-chat');
    expect(await wa.count(), 'no button');
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(600);
    const top = await wa.evaluate((e) => getComputedStyle(e).opacity);
    await page.evaluate(() => scrollTo(0, innerHeight * 2)); await page.waitForTimeout(900);
    const below = await wa.evaluate((e) => ({ o: getComputedStyle(e).opacity, v: getComputedStyle(e).visibility, r: e.getBoundingClientRect().toJSON() }));
    expect(top === '0' || top === 0, 'visible over hero: ' + top);
    expect(below.o === '1' && below.v === 'visible' && below.r.width > 0 && below.r.bottom <= (await page.evaluate(() => innerHeight)) + 1, 'not visible below hero ' + JSON.stringify(below));
  });

  // energy flow wow: scene changes on scroll (or tabs)
  await check('energyflow', cfg, page, async () => {
    const ef = page.locator('[data-module~="energyflow"]').first();
    await ef.scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
    const steps = ef.locator('[data-ef-step]');
    const n = await steps.count();
    const seen = new Set();
    const picks = ef.locator('[data-ef-pick]');
    if (await picks.first().isVisible().catch(() => false)) {
      for (let i = 0; i < await picks.count(); i++) { await tap(picks.nth(i)); await page.waitForTimeout(250); seen.add(await ef.getAttribute('data-flows')); }
    } else {
      for (let i = 0; i < n; i++) {
        await steps.nth(i).evaluate((e) => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(450);
        seen.add(await ef.getAttribute('data-flows'));
      }
    }
    const canvas = await ef.locator('canvas').count();
    expect(seen.size >= Math.min(3, n), `only ${seen.size} scenes of ${n}`);
    return `ok (${seen.size}/${n} scenes, ${canvas ? '3D canvas' : 'SVG/no canvas'})`;
  });

  // accordion (FAQ) + benefit folds
  await check('accordion', cfg, page, async () => {
    const item = page.locator('details.accordion__item').first();
    await item.scrollIntoViewIfNeeded();
    const was = await item.evaluate((d) => d.open);
    await tap(item.locator('summary'));
    await page.waitForTimeout(400);
    expect((await item.evaluate((d) => d.open)) !== was, 'did not toggle');
    const inner = await item.evaluate((d) => d.querySelector(':scope > :not(summary)')?.getBoundingClientRect().height || 0);
    expect(!was ? inner > 10 : true, 'opened but content height ' + inner);
  });

  // switcher (customer projects) + story tabs + YouTube facade
  await check('switcher', cfg, page, async () => {
    const b = page.locator('[data-switch]').nth(1);
    await b.scrollIntoViewIfNeeded();
    await tap(b); await page.waitForTimeout(400);
    expect((await b.getAttribute('aria-pressed')) === 'true', 'aria-pressed not true');
  });
  await check('youtube-facade', cfg, page, async () => {
    const link = page.locator('#kunden a[data-yt]:visible').first();
    await link.scrollIntoViewIfNeeded();
    await tap(link); await page.waitForTimeout(1200);
    const src = await page.locator('#kunden iframe.yt').first().getAttribute('src');
    expect(src && src.includes('youtube-nocookie.com/embed/'), 'no iframe');
    const r = await page.locator('#kunden iframe.yt').first().evaluate((f) => f.getBoundingClientRect().toJSON());
    expect(r.width > 100 && r.height > 100, 'iframe size ' + JSON.stringify(r));
    await page.screenshot({ path: `${OUT}${cfg}__youtube.jpg`, type: 'jpeg', quality: 50 });
  });

  // inline quiz: step 1 → 2
  await check('quiz-inline', cfg, page, async () => {
    const form = page.locator('form.quiz__form').first();
    await form.scrollIntoViewIfNeeded();
    if (!(await form.locator('input[name=interest]:checked').count())) await tap(form.locator('label:visible:has(input[name=interest])').first());
    const plz = form.locator('input[name=plz]:visible');
    if (await plz.count()) await plz.fill('86150');
    await tap(form.locator('[data-quiz-next]:visible').first());
    await page.waitForTimeout(500);
    expect(await form.locator('[data-quiz-back]:visible').count(), 'no step 2 (back button not visible)');
  });

  // Kontakt form → /vielen-dank/ (consent alternative: „Zustimmen und senden" if the submit is hidden)
  await check('kontakt-form', cfg, page, async () => {
    await page.goto(BASE + '/kontakt/', { waitUntil: 'load' });
    const form = page.locator('form[data-module~="form"]').first();
    await form.scrollIntoViewIfNeeded();
    await form.locator('#kf-name').fill('QA ' + cfg);
    await form.locator('#kf-tel').fill('+49 821 000000');
    await form.locator('#kf-mail').fill('qa@example.test');
    await form.locator('#kf-msg').fill('Cross-browser-Test 5.1');
    await tap(form.locator('label:has(input[name=consent]) .check__box').first());
    expect(await form.locator('input[name=consent]').isChecked(), 'consent box not checked');
    if (!SEND) return 'ok (filled, not sent)';
    const submit = form.locator('button[type=submit]:visible, [data-form-allow]:visible').first();
    await tap(submit);
    await page.waitForURL(/vielen-dank/, { timeout: 15000 });
  });

  // /quiz/ end to end
  await check('quiz-page', cfg, page, async () => {
    await page.goto(BASE + '/quiz/', { waitUntil: 'load' });
    const form = page.locator('form.quiz__form').first();
    for (let step = 0; step < 15; step++) {
      if (/vielen-dank/.test(page.url())) break;
      // answer every visible radio group / first checkbox group
      const groups = await form.evaluate((f) => {
        const vis = (e) => e.closest('label') && e.closest('label').getClientRects().length;
        const names = new Set([...f.querySelectorAll('input[type=radio], input[type=checkbox][name=interest]')].filter(vis).map((i) => i.name));
        return [...names];
      });
      for (const name of groups) {
        if (await form.locator(`input[name="${name}"]:checked`).count()) continue;
        await tap(form.locator(`label:visible:has(input[name="${name}"])`).first());
      }
      for (const [sel, val] of [['#qz-plz', '86150'], ['#qz-kwh', '4500'], ['#qz-name', 'QA ' + cfg], ['#qz-tel', '+49 821 000000'], ['#qz-mail', 'qa@example.test']]) {
        const f = form.locator(sel);
        if (await f.isVisible() && !(await f.inputValue())) await f.fill(val);
      }
      const c = form.locator('label:visible:has(input[name=consent])');
      if (await c.count() && !(await form.locator('input[name=consent]').isChecked())) await tap(c.first().locator('.check__box'));
      const next = form.locator('[data-quiz-next]:visible, [data-form-allow]:visible, button[type=submit]:visible').last();
      if (!(await next.count())) throw new Error('no next button at step ' + step);
      if (!SEND && ((await next.getAttribute('type')) === 'submit' || await next.evaluate((b) => b.hasAttribute('data-form-allow'))) && await form.locator('#qz-name').isVisible()) return `ok (${step} steps, not sent)`;
      await tap(next);
      await page.waitForTimeout(700);
    }
    await page.waitForURL(/vielen-dank/, { timeout: 15000 });
  });

  table[cfg].errors = errors.length ? errors.slice(0, 5).join(' | ') : 'none';
  console.log(`  ${cfg} errors: ${table[cfg].errors}`);
  await browser.close();
}
fs.writeFileSync(OUT + 'table.json', JSON.stringify(table, null, 1));
