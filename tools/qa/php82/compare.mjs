// Every page on PHP 7.4 (Local nginx) vs PHP 8.2 (start.sh, :8082): status + normalised HTML. Note: Node's fetch cannot set
// Host, so URLs where WordPress redirects to its canonical host show 301 on :8082 — check those with curl -H 'Host: nobil-local.local'.
const A = 'http://nobil-local.local', B = 'http://127.0.0.1:8082';
const get = (base, path) => fetch(base + path, { redirect: 'manual', headers: { Host: 'nobil-local.local' } });
const sm = async (u) => [...(await (await fetch(A + u)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const paths = [...new Set([...(await sm('/page-sitemap.xml')), ...(await sm('/post-sitemap.xml')), ...(await sm('/product-sitemap.xml')), ...(await sm('/project-sitemap.xml')),
  '/vielen-dank/', '/gibt-es-nicht/', '/category/uncategorized/', '/?s=solar', '/feed/', '/sitemap_index.xml', '/wp-json/', '/wp-login.php', '/robots.txt'])];
const norm = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/\?ver=[^"']+/g, '').replace(/name="_wpnonce" value="[^"]+"/g, '')
  .replace(/(nonce|_wpcf7_unit_tag|_wpcf7_container_post)[^>]*/g, '').replace(/\s+/g, ' ');
let diff = 0;
for (const p of paths) {
  const [a, b] = await Promise.all([get(A, p), get(B, p)]);
  const [ta, tb] = await Promise.all([a.text(), b.text()]);
  const same = norm(ta) === norm(tb);
  const tags = (h) => (h.match(/<[a-z]/g) || []).length;
  if (a.status !== b.status || !same) diff++;
  console.log(`${a.status === b.status ? '✓' : '✗'} ${a.status}/${b.status} ${same ? 'same' : `DIFF tags ${tags(ta)}/${tags(tb)} len ${ta.length}/${tb.length}`} ${p}`);
}
console.log('pages', paths.length, 'with differences', diff);
