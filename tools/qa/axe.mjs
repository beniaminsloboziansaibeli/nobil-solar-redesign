// axe-core WCAG 2.2 AA audit (task 5.2): every page at 375 + 1440 (reduced motion), plus open states (consent dialog, drawer,
// mega menu, inline quiz step 2, Kontakt with server errors). Aggregates violations by rule → pages + example targets.
// Playwright + axe-core outside the repo (PW_DIR, see pages.mjs; there also: npm i axe-core@4.10.3):
//   PW_DIR=~/pw BASE=http://nobil-local.local node tools/qa/axe.mjs   → Markdown on stdout + axe-report.md in OUT
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

const req = createRequire(path.join(process.env.PW_DIR || '', '/'));
const { chromium } = req('playwright');
const axeSrc = fs.readFileSync(req.resolve('axe-core/axe.min.js'), 'utf8');
const OUT = process.env.OUT || path.join(os.tmpdir(), 'nobil-axe/');
fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.BASE || 'http://nobil-local.local';
const PAGES = [
  '/', '/photovoltaik/', '/stromspeicher/', '/warmepumpen/', '/wallbox/', '/klimaange/', '/energiemanagement/',
  '/photovoltaik-munchen/', '/muenchen-waermepumpen/', '/uber-uns/', '/kontakt/', '/vielen-dank/', '/projects/',
  '/project/bobingen/', '/blog/', '/blog/photovoltaik-mit-oder-ohne-speicher/', '/quiz/', '/impressum/',
  '/datenschutzerklarung/', '/gibt-es-nicht/',
];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const agg = {};
const run = async (page, label) => {
  await page.addScriptTag({ content: axeSrc });
  const r = await page.evaluate((tags) => window.axe.run(document, { runOnly: { type: 'tag', values: tags }, resultTypes: ['violations'] }), TAGS);
  for (const v of r.violations) {
    const a = (agg[v.id] ||= { impact: v.impact, help: v.help, where: new Set(), nodes: new Map() });
    a.where.add(label);
    for (const n of v.nodes.slice(0, 6)) a.nodes.set(n.target.join(' '), (n.failureSummary || '').split('\n').slice(1, 2).join(' ').slice(0, 160));
  }
  return r.violations.length;
};
const b = await chromium.launch();
for (const [w, h, mobile] of [[375, 812, true], [1440, 900, false]]) {
  for (const p of PAGES) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(BASE + p, { waitUntil: 'load' });
    await page.waitForTimeout(500);
    // full scroll so lazy content / reveals are in their final state
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.7) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await page.waitForTimeout(400);
    const n = await run(page, `${w} ${p} (banner)`);
    // states, only once per width on a representative page
    if (p === '/photovoltaik/') {
      await page.locator('[data-consent-open]').click(); await page.waitForTimeout(300);
      await run(page, `${w} dialog`); await page.keyboard.press('Escape'); await page.waitForTimeout(200);
      await page.locator('#consent [data-consent="necessary"]').click(); await page.waitForTimeout(300);
      if (await page.locator('[data-drawer-open]').isVisible()) { await page.locator('[data-drawer-open]').click(); await page.waitForTimeout(500); await run(page, `${w} drawer`); await page.locator('[data-drawer-close]').click(); }
      if (await page.locator('[data-mega-toggle]').isVisible()) { await page.locator('[data-mega-toggle]').click(); await page.waitForTimeout(400); await run(page, `${w} mega`); await page.keyboard.press('Escape'); }
      // inline quiz: Weiter without answers → error state, then step 2
      const form = page.locator('form.quiz__form');
      await form.locator('[data-quiz-next]:visible').first().click(); await page.waitForTimeout(300);
      await run(page, `${w} quiz step 2`);
    }
    if (p === '/kontakt/') {
      await page.locator('#consent [data-consent="necessary"]').click().catch(() => {});
      await page.locator('form[data-module~="form"] button[type=submit]:visible, form[data-module~="form"] [data-form-allow]:visible').first().click(); await page.waitForTimeout(800);
      await run(page, `${w} kontakt invalid`);
    }
    console.log(w, p, n);
    await ctx.close();
  }
}
await b.close();
const out = Object.entries(agg).sort((a, b) => b[1].where.size - a[1].where.size)
  .map(([id, a]) => `### ${id} (${a.impact}) — ${a.help}\nwhere (${a.where.size}): ${[...a.where].slice(0, 12).join(' · ')}\n${[...a.nodes].slice(0, 8).map(([t, s]) => `- \`${t}\` ${s}`).join('\n')}`).join('\n\n');
fs.writeFileSync(path.join(OUT, 'axe-report.md'), out || 'no violations');
console.log('\n' + (out || 'no violations'));
