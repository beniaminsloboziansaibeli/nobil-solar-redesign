// Link check (task 5.2): crawls the site from / + the Yoast sitemap — every internal page, every href/src/srcset/poster, #anchors
// on the page and across pages; external links checked once (HEAD, then GET). Plain Node, no browser. Some sites answer 4xx to
// scripts only — confirm reported external links in a real browser. EXT=0 skips external links.
//   BASE=http://nobil-local.local node tools/qa/links.mjs
const BASE = process.env.BASE || 'http://nobil-local.local';
const HOST = new URL(BASE).host;
const EXT = process.env.EXT !== '0';
const queue = new Set(['/']);
const pages = new Map(); // path → { status, html }
const refs = new Map(); // url → Set(from)
const ids = new Map(); // path → Set(ids)
const addRef = (url, from) => { (refs.get(url) || refs.set(url, new Set()).get(url)).add(from); };

// sitemap
try {
  const idx = await (await fetch(BASE + '/sitemap_index.xml')).text();
  for (const sm of idx.match(/<loc>[^<]+<\/loc>/g) || []) {
    const xml = await (await fetch(sm.slice(5, -6))).text();
    for (const loc of xml.match(/<loc>[^<]+<\/loc>/g) || []) { const u = new URL(loc.slice(5, -6)); if (u.host === HOST && !/\.(jpg|png|webp|avif)$/.test(u.pathname)) queue.add(u.pathname); }
  }
} catch (e) { console.log('sitemap', e.message); }
const sitemapCount = queue.size;

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#0?38;/g, '&');
while (queue.size) {
  const path = queue.values().next().value; queue.delete(path);
  if (pages.has(path)) continue;
  const r = await fetch(BASE + path, { redirect: 'manual' });
  const html = r.headers.get('content-type')?.includes('html') ? await r.text() : '';
  pages.set(path, { status: r.status, location: r.headers.get('location') });
  if (r.status >= 300 && r.status < 400) { const l = new URL(r.headers.get('location'), BASE); if (l.host === HOST) queue.add(l.pathname); continue; }
  ids.set(path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  const urls = [
    ...[...html.matchAll(/\s(?:href|src|poster|data-src)="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+/)[0])),
  ].map(decode);
  for (const raw of urls) {
    if (/^(mailto|tel|javascript|data|sms|whatsapp):/i.test(raw)) continue;
    let u; try { u = new URL(raw, BASE + path); } catch { addRef('BAD-URL ' + raw, path); continue; }
    if (u.host === HOST) {
      if (u.pathname.startsWith('/wp-json') || u.pathname.startsWith('/xmlrpc') || u.pathname.startsWith('/wp-admin') || u.pathname.includes('/feed') || u.pathname.startsWith('/comments')) continue;
      if (u.hash && u.pathname === path) { if (!ids.get(path).has(decodeURIComponent(u.hash.slice(1))) && u.hash !== '#') addRef('ANCHOR ' + path + u.hash, path); }
      else if (u.hash) addRef('XANCHOR ' + u.pathname + u.hash, path);
      const isPage = !/\.[a-z0-9]{2,5}$/i.test(u.pathname);
      if (isPage) queue.add(u.pathname); else addRef(u.origin + u.pathname, path);
    } else if (/^https?:/.test(u.protocol)) addRef(u.href, path);
  }
}
const bad = [];
for (const [p, v] of pages) if (v.status >= 400 && p !== '/gibt-es-nicht/') bad.push(`PAGE ${v.status} ${p} ← ${[...(refs.get(BASE + p) || [])].slice(0, 3).join(', ')}`);
const extOk = {};
for (const [url, from] of refs) {
  const src = [...from].slice(0, 3).join(', ');
  if (url.startsWith('ANCHOR ')) { bad.push(`${url} (missing id)`); continue; }
  if (url.startsWith('XANCHOR ')) {
    const [, rest] = url.split(' '); const [p, h] = rest.split('#');
    if (pages.has(p) && ids.get(p) && !ids.get(p).has(decodeURIComponent(h))) bad.push(`ANCHOR ${rest} (missing id) ← ${src}`);
    continue;
  }
  if (url.startsWith('BAD-URL')) { bad.push(`${url} ← ${src}`); continue; }
  const internal = new URL(url).host === HOST;
  if (!internal && !EXT) continue;
  try {
    let r = await fetch(url, { method: 'HEAD', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh) nobil-linkcheck' }, signal: AbortSignal.timeout(15000) });
    if (r.status === 405 || r.status === 403 || r.status === 404 && !internal) r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh) nobil-linkcheck' }, signal: AbortSignal.timeout(15000) });
    if (r.status >= 400) bad.push(`${internal ? 'ASSET' : 'EXT'} ${r.status} ${url} ← ${src}`);
    else if (!internal) extOk[url] = r.status;
  } catch (e) { bad.push(`${internal ? 'ASSET' : 'EXT'} ERR ${url} (${e.cause?.code || e.name}) ← ${src}`); }
}
console.log(`pages crawled: ${pages.size} (sitemap ${sitemapCount}), refs: ${refs.size}, external ok: ${Object.keys(extOk).length}`);
console.log('redirects:', [...pages].filter(([, v]) => v.status >= 300 && v.status < 400).map(([p, v]) => `${p} → ${v.location}`).join(' | ') || 'none');
console.log(bad.length ? bad.join('\n') : 'no broken links');
console.log('external hosts:', [...new Set(Object.keys(extOk).map((u) => new URL(u).host))].join(', '));
