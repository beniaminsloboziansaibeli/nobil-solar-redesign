// Smoke test after an install (staging 5.4, launch 5.5, any update) — plain Node, no browser:
//   BASE=https://staging.nobil-solar.de EXPECT=staging [AUTH=user:pass] node tools/qa/smoke.mjs
//   BASE=https://nobil-solar.de EXPECT=production node tools/qa/smoke.mjs
// AUTH = the staging folder protection (never commit it). Exit code 1 when a check fails (✗); ⚠ = look at it.
// Checks: every old live URL (docs/content/*.md) ends on 200; old project URLs 301 → new; every sitemap page 200 with the new
// theme, one h1, „… | Nobil Solar" title, robots as expected; no open content on production (launch guard); 404 page; security
// headers incl. Permissions-Policy (YouTube); theme CSS/JS 200 with compression + caching; forms wired to CF7 (+ reCAPTCHA key).
import fs from 'node:fs';
import path from 'node:path';

const BASE = (process.env.BASE || 'http://nobil-local.local').replace(/\/$/, '');
const EXPECT = process.env.EXPECT || (/staging|local/.test(BASE) ? 'staging' : 'production');
const headers = { 'User-Agent': 'nobil-smoke/1 (+tools/qa/smoke.mjs)', 'Accept-Encoding': 'gzip, br' };
if (process.env.AUTH) headers.Authorization = 'Basic ' + Buffer.from(process.env.AUTH).toString('base64');
const root = path.resolve(import.meta.dirname, '../..');
const out = [];
let fails = 0;
const report = (ok, what, note = '') => { if (ok === false) fails++; out.push(`${ok === true ? '✓' : ok === false ? '✗' : '⚠'} ${what}${note ? ' — ' + note : ''}`); };
const get = (p, opts = {}) => fetch(p.startsWith('http') ? p : BASE + p, { redirect: 'manual', headers, ...opts });
const follow = async (p) => {
  const chain = [];
  let url = BASE + p;
  for (let i = 0; i < 4; i++) {
    const r = await get(url);
    chain.push(r.status);
    if (r.status < 300 || r.status >= 400) return { status: r.status, chain, url, res: r };
    url = new URL(r.headers.get('location'), url).href;
  }
  return { status: 'loop', chain, url };
};

// 1. old live URLs (content inventory) and old project URLs
const old = [...new Set(fs.readdirSync(path.join(root, 'docs/content')).flatMap((f) => [...fs.readFileSync(path.join(root, 'docs/content', f), 'utf8').matchAll(/source: https:\/\/nobil-solar\.de(\/[^ ]*)/g)].map((m) => m[1])))];
const projectMoves = [['/project/photovoltaik-sonnenenergie-fur-ihr-zuhause-von-nobil-solar/', '/project/bobingen/'], ['/project/project-2/', '/project/augsburg/'],
  ['/project/project-3/', '/project/sachsen/'], ['/project/project-3-2/', '/project/bergkirchen/'], ['/project/project-3-2-2/', '/project/muenchen/'], ['/project/project-3-2-2-2/', '/project/lehrberg/']];
let oldOk = 0;
for (const p of old) {
  const r = await follow(p);
  if (r.status === 200) oldOk++;
  else report(false, `old URL ${p}`, `ends on ${r.status} (${r.chain.join(' → ')})`);
}
report(oldOk === old.length, `old live URLs: ${oldOk}/${old.length} answer 200`);
for (const [from, to] of projectMoves) {
  const r = await get(from);
  const loc = r.headers.get('location') || '';
  report(r.status === 301 && loc.endsWith(to), `redirect ${from}`, `${r.status} → ${loc.replace(BASE, '') || '–'}`);
}

// 2. sitemap pages
const sitemap = async (u) => { const r = await get(u); return r.ok ? [...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]) : []; };
const maps = await sitemap('/sitemap_index.xml');
report(maps.length > 0, 'Yoast sitemap', `${maps.length} sitemaps`);
const pages = [...new Set((await Promise.all(maps.map(sitemap))).flat())].map((u) => new URL(u).pathname);
const open = {};
let php = '';
for (const p of pages) {
  const r = await get(p);
  php ||= r.headers.get('x-powered-by') || '';
  const html = r.status === 200 ? await r.text() : '';
  const problems = [];
  if (r.status !== 200) problems.push(`status ${r.status}`);
  if (html && !html.includes('/themes/nobil-v2/')) problems.push('not the nobil-v2 theme');
  if (html && (html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${(html.match(/<h1[\s>]/g) || []).length} h1`);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  if (html && !/\| Nobil Solar( –|$)/.test(title.trim())) problems.push(`title „${title}"`);
  const noindex = /<meta name=["']robots["'][^>]*noindex/.test(html);
  if (html && EXPECT === 'production' && noindex) problems.push('noindex on production');
  if (html && EXPECT === 'staging' && !noindex) problems.push('indexable on staging');
  const todo = (html.match(/\[\[TODO|is-proto|data-media="/g) || []).length;
  if (todo) open[p] = todo;
  if (problems.length) report(false, `page ${p}`, problems.join(', '));
}
report(pages.length > 25, `sitemap pages: ${pages.length} checked`, php ? `PHP ${php.replace(/^PHP\//, '')}` : '');
const openPages = Object.entries(open);
if (EXPECT === 'production') {
  const bad = openPages.filter(([p]) => p !== '/datenschutzerklarung/');
  report(bad.length === 0, 'launch guard: no open content', bad.map(([p, n]) => `${p} (${n})`).join(', '));
  if (open['/datenschutzerklarung/']) report(false, 'Datenschutz still has [[TODO]]', 'lawyer (Q24) — must be filled before launch');
} else {
  report(null, `open content shown on ${openPages.length} pages (staging: expected until the owners answer)`);
}

// 3. 404, headers, assets, forms
const nf = await get('/diese-seite-gibt-es-nicht-' + Date.now() + '/');
report(nf.status === 404, '404 page', `status ${nf.status}`);
const home = await get('/');
const h = (k) => home.headers.get(k) || '';
const html = await home.text();
const pp = h('permissions-policy');
report(!/autoplay=\(\)/.test(pp), 'Permissions-Policy allows YouTube autoplay', pp ? pp.match(/autoplay=[^,]*/)?.[0] : 'no header');
if (BASE.startsWith('https')) report(!!h('strict-transport-security'), 'HSTS header');
report(h('x-content-type-options') === 'nosniff' ? true : EXPECT === 'production' ? false : null, 'X-Content-Type-Options nosniff', h('x-content-type-options') || 'missing (headers plugin)');
const assets = [...html.matchAll(/(?:href|src)=["']([^"']*\/themes\/nobil-v2\/assets\/dist\/[^"']+\.(?:css|js)[^"']*)["']/g)].map((m) => m[1]);
for (const a of [...new Set(assets)]) {
  const r = await get(a);
  const enc = r.headers.get('content-encoding') || 'none';
  const cache = r.headers.get('cache-control') || r.headers.get('expires') || 'none';
  report(r.status === 200 ? (enc === 'none' || cache === 'none' ? null : true) : false, `asset ${a.replace(BASE, '').split('?')[0]}`, `${r.status}, encoding ${enc}, cache ${cache}`);
}
const third = [...html.matchAll(/<script[^>]+src="(https?:\/\/[^"]+)"/g)].map((m) => new URL(m[1]).host).filter((x) => x !== new URL(BASE).host);
report(third.length === 0, 'no third-party script in the HTML before consent', third.join(', '));
for (const p of ['/kontakt/', '/quiz/']) {
  const t = await (await get(p)).text();
  const cf7 = /data-cf7="[^"]+feedback"/.test(t);
  const key = /data-recaptcha="[^"]+"/.test(t);
  report(cf7 ? (key || EXPECT !== 'production' ? true : null) : false, `form on ${p}`, `${cf7 ? 'CF7 endpoint' : 'no CF7 endpoint'}, ${key ? 'reCAPTCHA key set' : 'no reCAPTCHA key'}`);
}
report(/id="consent"/.test(html), 'consent banner in the page');

console.log(`# Smoke test — ${BASE} (${EXPECT}, ${new Date().toISOString().slice(0, 16)})\n\n${out.join('\n')}\n\n${fails ? `✗ ${fails} failed` : '✓ all checks passed'}`);
process.exit(fails ? 1 : 0);
