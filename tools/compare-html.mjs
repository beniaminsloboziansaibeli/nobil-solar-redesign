// Before/after comparison page from two tools/section-shots.mjs runs. node tools/compare-html.mjs <dir-with-before-after> <notes.json>
// notes.json: { "title": "...", "summary": ["..."], "sections": { "<section-id>": ["note", …] } } — sections without notes = unchanged.
import fs from 'node:fs';
import path from 'node:path';
const [dir, notesFile] = process.argv.slice(2);
const B = JSON.parse(fs.readFileSync(path.join(dir, 'before/index.json')));
const A = JSON.parse(fs.readFileSync(path.join(dir, 'after/index.json')));
const N = JSON.parse(fs.readFileSync(notesFile));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const widths = Object.keys(B).sort((a, b) => b - a);
const rows = (w) => B[w].map((b) => {
  const a = A[w].find((x) => x.id === b.id) || {};
  const notes = N.sections[b.id] || [];
  const dh = a.h ? Math.round(a.h - b.h) : 0;
  return `<section class="row${notes.length ? ' is-changed' : ''}">
  <header><h2>${esc(b.title || b.id)} <small>#${esc(b.id)}</small></h2>
  <p class="meta">${Math.round(b.h)} px → ${Math.round(a.h || 0)} px${dh ? ` (${dh > 0 ? '+' : ''}${dh})` : ''}</p>
  ${notes.length ? `<ul>${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : '<p class="same">Neschimbat (doar efectul global al tokenului h3, dacă există titluri h3).</p>'}</header>
  <div class="pair"><figure><figcaption>Before</figcaption><img loading="lazy" src="before/${b.file}" alt=""></figure>
  <figure><figcaption>After</figcaption><img loading="lazy" src="after/${a.file}" alt=""></figure></div>
</section>`;
}).join('\n');
const html = `<!doctype html><html lang="ro"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(N.title)}</title>
<style>
:root{--bg:#fff;--ink:#1f2024;--muted:#686a70;--line:#e3e3e1;--surface:#f6f6f5;--accent:#ef7830}
@media (prefers-color-scheme:dark){:root{--bg:#18191c;--ink:#f2f2f2;--muted:#a3a5ab;--line:#33353a;--surface:#222327}}
*{box-sizing:border-box}body{margin:0;font:15px/1.5 system-ui,sans-serif;background:var(--bg);color:var(--ink)}
.top{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;padding:12px 16px;background:var(--bg);border-bottom:1px solid var(--line)}
.top h1{margin:0;font-size:18px;font-weight:500}.top label{color:var(--muted)}
button{font:inherit;padding:6px 12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}
button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
main{max-width:1800px;margin:auto;padding:16px}
.summary{background:var(--surface);padding:16px 20px;margin-bottom:24px}.summary h2{margin:0 0 8px;font-size:16px}
.row{border-top:1px solid var(--line);padding:20px 0}.row h2{margin:0;font-size:17px;font-weight:500}.row small{color:var(--muted);font-weight:400}
.row.is-changed h2::before{content:"●";color:var(--accent);margin-right:8px}
.meta,.same{color:var(--muted);margin:4px 0}.row ul{margin:8px 0 0;padding-left:20px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:14px;align-items:start}
.pair figure{margin:0;border:1px solid var(--line)}.pair figcaption{padding:4px 8px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);background:var(--surface)}
.pair img{display:block;width:100%;height:auto}
[data-w="375"] .pair{max-width:820px}
body.only-changed .row:not(.is-changed){display:none}
@media (max-width:700px){.pair{grid-template-columns:1fr}}
</style>
<div class="top"><h1>${esc(N.title)}</h1>
<div>${widths.map((w, i) => `<button data-show="${w}" aria-pressed="${i === 0}">${w} px</button>`).join(' ')}</div>
<label><input type="checkbox" id="oc"> doar secțiunile schimbate</label></div>
<main><div class="summary"><h2>Ce am schimbat</h2><ul>${N.summary.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
${widths.map((w, i) => `<div data-w="${w}"${i ? ' hidden' : ''}>${rows(w)}</div>`).join('\n')}</main>
<script>
document.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-show]').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('[data-w]').forEach(d=>d.hidden=d.dataset.w!==b.dataset.show)});
oc.onchange=()=>document.body.classList.toggle('only-changed',oc.checked);
</script></html>`;
fs.writeFileSync(path.join(dir, 'compare.html'), html);
console.log('written', path.join(dir, 'compare.html'));
