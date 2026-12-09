// Builds the design-concept deck: node presentation/deck.mjs [de|ro] → presentation/out/deck-<lang>.html
// Slides are absolutely laid out on a 1920 × 1080 canvas. Elements with class "art" (pictures, frames, 3D, glows) are
// rasterised at 2× by render.mjs; all text stays vector in the PDF.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(DIR, '..');
const lang = process.argv[2] || 'de';
const t = (await import(`./copy-${lang}.mjs`)).default;

// full pages (> 8192 px) as PNG — headless Chrome draws neither tall JPEGs nor WebP; WebP assets are converted to shots/assets/
const S = (n) => `../shots/${n}.${n.endsWith('-full') ? 'png' : 'jpg'}`;
const A = (p) => `../../src/assets/${p}`;
const W = (p) => `../shots/assets/${path.basename(p).replace(/\.webp$/, p.includes('partners') ? '.png' : '.jpg')}`;
const OLD = (p) => `../../docs/current-site/${p}`;
const pad = (n) => String(n).padStart(2, '0');
const font = (w) => `@font-face{font-family:Geist;font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(DIR, `fonts/geist-${w}.woff2`)).toString('base64')}) format('woff2')}`;

// frames
const win = ({ src, url = 'nobil-solar.de', x, y, w, h, cut = 0, style = '' }) =>
  `<div class="win art" style="left:${x}px;top:${y}px;width:${w}px;${style}"><div class="win__bar"><span class="win__url">${url}</span></div><div class="win__view" style="height:${h}px"><img decoding="sync" src="${src}" alt="" style="margin-top:${-cut}px"></div></div>`;
const phone = ({ src, x, y, w = 300, style = '' }) =>
  `<div class="phone art" style="left:${x}px;top:${y}px;width:${w}px;${style}"><div class="phone__screen"><img decoding="sync" src="${src}" alt=""></div></div>`;
const crop = ({ src, x, y, w, h, pos = '50% 0', cls = '', style = '' }) =>
  `<div class="abs crop art ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${style}"><img decoding="sync" src="${src}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:${pos}"></div>`;
const glow = (x, y, d, op = 1) => `<div class="glow art" style="left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px;opacity:${op}"></div>`;
const eyebrow = (text) => `<div class="chrome"><span class="eyebrow">${text}</span></div>`;

// logo geometry (viewBox 122 × 36, dot centre ≈ 116.7 / 31.3)
const logoDot = (x, y, h) => ({ x: x + 116.7 * (h / 36), y: y + 31.3 * (h / 36), d: 9.2 * (h / 36) });

const slides = [];
const add = (cls, html, { num = true } = {}) => slides.push({ cls, html, num });

// 01 — cover
{
  const L = { x: 120, y: 640, h: 250 };
  const dot = logoDot(L.x, L.y, L.h);
  add('slide--dark', `
    <img decoding="sync" class="abs art" src="${S('cf-6.2')}" alt="" style="inset:0;width:1920px;height:1080px;object-fit:cover;object-position:50% 45%">
    <div class="abs art" style="inset:0;background:linear-gradient(90deg,rgb(14 15 18/.88) 0%,rgb(14 15 18/.6) 34%,rgb(14 15 18/.08) 68%),linear-gradient(0deg,rgb(14 15 18/.75) 0%,rgb(14 15 18/0) 48%),linear-gradient(180deg,rgb(14 15 18/.45) 0%,rgb(14 15 18/0) 22%)"></div>
    ${glow(dot.x, dot.y, 760, 0.95)}
    <div class="chrome"><span class="eyebrow">${t.cover.kicker}</span><span class="label">${t.date}</span></div>
    <p class="abs" style="left:128px;top:${L.y - 150}px;font-size:110px;line-height:1;font-weight:300;letter-spacing:-.045em">${t.cover.pre}</p>
    <img decoding="sync" class="abs" src="${A('brand/logo-on-dark.svg')}" alt="nobil." style="left:${L.x}px;top:${L.y}px;height:${L.h}px">
    <p class="abs small" style="left:128px;bottom:56px;color:rgb(255 255 255/.75)">${t.author}</p>
  `, { num: false });
}

// 02 — at a glance
add('', `
  ${eyebrow(t.glance.eyebrow)}
  <p class="abs h2" style="left:128px;top:170px;width:1180px">${t.glance.statement}</p>
  <div class="abs" style="left:1424px;top:178px;width:368px">
    <p class="label" style="margin-bottom:18px">${t.glance.toc}</p>
    <ol class="rows" style="list-style:none">${t.chapters.map((c, i) => `<li style="display:flex;gap:18px;padding:11px 0;font-size:19px"><span class="muted" style="width:28px;font-variant-numeric:tabular-nums">${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', '—'][i]}</span>${c}</li>`).join('')}</ol>
  </div>
  <div class="abs" style="left:128px;top:640px;width:1664px;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line)">
    ${t.glance.facts.map(([n, l]) => `<div style="padding-top:44px"><p class="num" style="font-size:132px">${n}</p><p class="body" style="margin-top:26px;color:var(--ink)">${l}</p></div>`).join('')}
  </div>
`);

// 03 — where we start (old site)
add('slide--glow', `
  ${eyebrow(t.start.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:170px;width:620px">${t.start.title.replace(/\. /g, '.<br>')}</h2>
  <p class="abs body" style="left:128px;top:470px;width:520px">${t.start.text}</p>
  <div class="scene" style="perspective:2400px;perspective-origin:70% 40%">
    ${win({ src: OLD('photovoltaik-1440.png'), url: 'nobil-solar.de/photovoltaik/', x: 1080, y: 120, w: 760, h: 520, style: 'transform:rotateY(-18deg) translateZ(-260px);opacity:.75' })}
    ${win({ src: OLD('home-1440.png'), url: 'nobil-solar.de', x: 800, y: 220, w: 900, h: 600, style: 'transform:rotateY(-18deg)' })}
    ${phone({ src: OLD('home-375.png'), x: 1480, y: 330, w: 250, style: 'transform:rotateY(-18deg) translateZ(340px)' })}
  </div>
  <p class="abs small" style="left:800px;bottom:56px">${t.start.caption}</p>
`);

// 04 — what we improve
add('', `
  ${eyebrow(t.improve.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:140px;width:1400px">${t.improve.title}</h2>
  <div class="abs" style="left:128px;top:300px;width:1664px">
    <div style="display:grid;grid-template-columns:250px 1fr 1fr;gap:56px;padding-bottom:16px"><span></span><span class="label">${t.improve.cols[0]}</span><span class="label" style="color:var(--ink)">${t.improve.cols[1]}</span></div>
    <div class="rows">${t.improve.rows.map(([k, a, b]) => `<div style="display:grid;grid-template-columns:250px 1fr 1fr;gap:56px;padding:24px 0 25px;align-items:baseline">
      <span class="h4">${k}</span><span class="improve-old" style="font-size:20px;line-height:1.5;color:var(--muted)">${a}</span>
      <span style="font-size:22px;line-height:1.45;display:flex;gap:14px;align-items:flex-start"><i class="sun" style="font-size:44px;flex:none;margin-top:11px"></i><span>${b}</span></span></div>`).join('')}</div>
  </div>
`);

// 05 — before / after
add('slide--dark', `
  <div class="abs crop art" style="left:0;top:0;width:958px;height:1080px"><img decoding="sync" src="${OLD('home-1440.png')}" alt=""></div>
  <div class="abs crop art" style="left:962px;top:0;width:958px;height:1080px"><img decoding="sync" src="${S('home-full')}" alt=""></div>
  <div class="abs art" style="left:0;bottom:0;width:1920px;height:560px;background:linear-gradient(0deg,rgb(14 15 18/.97) 0%,rgb(14 15 18/.9) 38%,rgb(14 15 18/0) 100%)"></div>
  <div class="abs art" style="left:958px;top:0;width:4px;height:1080px;background:#fff"></div>
  <div class="abs art" style="left:928px;top:508px;width:64px;height:64px;border-radius:50%;background:var(--sun);box-shadow:0 0 0 6px #fff,0 0 80px 20px rgb(239 120 48/.55)"></div>
  <span class="tag tag--dark" style="left:128px;top:842px;box-shadow:inset 0 0 0 1px rgb(255 255 255/.3)">${t.split.before}</span>
  <p class="abs h3" style="left:128px;top:900px;width:700px;color:#fff">${t.split.capBefore}</p>
  <span class="tag" style="left:1090px;top:842px">${t.split.after}</span>
  <p class="abs h3" style="left:1090px;top:900px;width:720px;color:#fff">${t.split.capAfter}</p>
`);

// 06 — the dot is the sun
{
  const L = { x: 486, y: 250, h: 280 };
  const dot = logoDot(L.x, L.y, L.h);
  add('slide--dark', `
    <div class="abs art" style="inset:0;background:radial-gradient(1400px 900px at ${dot.x}px ${dot.y}px,rgb(239 120 48/.16) 0%,rgb(239 120 48/0) 60%),#17181B"></div>
    ${glow(dot.x, dot.y, 1500, 0.9)}
    ${glow(dot.x, dot.y, 420, 1)}
    ${eyebrow(t.sun.eyebrow)}
    <img decoding="sync" class="abs" src="${A('brand/logo-on-dark.svg')}" alt="nobil." style="left:${L.x}px;top:${L.y}px;height:${L.h}px">
    <h2 class="abs h1" style="left:128px;top:730px;width:900px">${t.sun.title}</h2>
    <p class="abs lead" style="left:1100px;top:742px;width:690px;color:var(--on-dark-muted)">${t.sun.text}</p>
  `);
}

// 07 — principles
add('', `
  ${eyebrow(t.principles.eyebrow)}
  ${glow(1560, 400, 620, .9)}
  <div class="abs art" style="left:1500px;top:340px;width:120px;height:120px;border-radius:50%;background:var(--sun)"></div>
  <h2 class="abs h-mega" style="left:120px;top:150px;width:1300px;font-size:150px">${t.principles.title.replace(/\. /g, '.<br>')}</h2>
  <div class="abs" style="left:128px;top:720px;width:1664px;display:grid;grid-template-columns:repeat(4,1fr);gap:48px">
    ${t.principles.items.map(([h, p], i) => `<div style="border-top:1px solid var(--ink);padding-top:26px"><p class="label accent-text">${pad(i + 1)}</p><p class="h4" style="margin:18px 0 14px">${h}</p><p class="small" style="font-size:18px">${p}</p></div>`).join('')}
  </div>
`);

// 08 — imagery
add('slide--dark', `
  ${eyebrow(t.imagery.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:170px;width:560px">${t.imagery.title}</h2>
  <p class="abs body" style="left:128px;top:520px;width:500px">${t.imagery.text}</p>
  <p class="abs small" style="left:128px;bottom:56px;width:560px">${t.imagery.caption}</p>
  ${crop({ src: S('cover-f1'), x: 744, y: 120, w: 1048, h: 520, pos: '50% 30%' })}
  ${crop({ src: W('waermepumpe-1280.webp'), x: 744, y: 660, w: 340, h: 300 })}
  ${crop({ src: W('wallbox-1280.webp'), x: 1098, y: 660, w: 340, h: 300, pos: '50% 50%' })}
  ${crop({ src: W('pv-haus-abend-1280.webp'), x: 1452, y: 660, w: 340, h: 300, pos: '60% 50%' })}
`);

// 09 — logo
add('', `
  ${eyebrow(t.logo.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:140px;width:1000px">${t.logo.title}</h2>
  <p class="abs body" style="left:1200px;top:156px;width:592px">${t.logo.text}</p>
  <div class="abs art" style="left:128px;top:340px;width:820px;height:420px;background:var(--surface)"></div>
  <img decoding="sync" class="abs" src="${A('brand/logo.svg')}" alt="" style="left:${128 + 410 - 240}px;top:${340 + 210 - 71}px;height:142px">
  <div class="abs art" style="left:964px;top:340px;width:520px;height:420px;background:var(--ink)"></div>
  <img decoding="sync" class="abs" src="${A('brand/logo-on-dark.svg')}" alt="" style="left:${964 + 260 - 152}px;top:${340 + 210 - 45}px;height:90px">
  <div class="abs art" style="left:1500px;top:340px;width:292px;height:420px;background:var(--surface)"></div>
  <img decoding="sync" class="abs art" src="${A('brand/icon-b-n.svg')}" alt="" style="left:${1500 + 146 - 80}px;top:${340 + 150 - 80}px;width:160px;height:160px">
  <img decoding="sync" class="abs art" src="${A('brand/icon-b-n.svg')}" alt="" style="left:${1500 + 146 - 64}px;top:${340 + 300}px;width:48px;height:48px">
  <img decoding="sync" class="abs art" src="${A('brand/icon-b-n.svg')}" alt="" style="left:${1500 + 146 + 2}px;top:${340 + 308}px;width:32px;height:32px">
  <img decoding="sync" class="abs art" src="${A('brand/icon-b-n.svg')}" alt="" style="left:${1500 + 146 + 50}px;top:${340 + 316}px;width:16px;height:16px">
  ${t.logo.labels.map((l, i) => `<p class="abs label" style="left:${[128, 964, 1500][i]}px;top:780px">${l}</p>`).join('')}
  <div class="abs" style="left:128px;top:870px;width:1664px;display:grid;grid-template-columns:repeat(4,1fr);gap:48px">
    ${t.logo.rules.map((r) => `<p style="border-top:1px solid var(--line);padding-top:18px;font-size:19px;line-height:1.45">${r}</p>`).join('')}
  </div>
`);

// 10 — colours
{
  const widths = [560, 330, 380, 190, 110, 94];
  let x = 128;
  const bars = t.colors.swatches.map(([name, hex, use], i) => {
    const dark = i === 2 || i === 3 || i === 5;
    const w = widths[i];
    const html = `<div class="abs art" style="left:${x}px;top:380px;width:${w}px;height:700px;background:${hex};${i === 0 ? 'box-shadow:inset 0 0 0 1px var(--line)' : ''}"></div>
      <div class="abs" style="left:${x + 22}px;top:${i >= 4 ? 870 : 900}px;width:${w - 30}px;color:${dark ? '#fff' : 'var(--ink)'}">
        <p style="font-size:${w < 150 ? 17 : 24}px;line-height:1.2;font-weight:400">${name}</p>
        <p style="font-size:15px;margin-top:6px;opacity:.75;letter-spacing:.04em">${hex}</p>
        ${w >= 190 ? `<p style="font-size:15px;margin-top:4px;opacity:.75">${use}</p>` : ''}
      </div>`;
    x += w;
    return html;
  });
  add('', `
    ${eyebrow(t.colors.eyebrow)}
    <h2 class="abs h1" style="left:128px;top:140px;width:900px">${t.colors.title.replace(/\. /g, '.<br>')}</h2>
    <div class="abs" style="left:1100px;top:150px;width:692px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px">
      ${t.colors.contrast.map(([r, l]) => `<div style="border-top:1px solid var(--line);padding-top:14px"><p style="font-size:34px;font-weight:300;letter-spacing:-.03em">${r}</p><p class="small" style="margin-top:4px">${l}</p></div>`).join('')}
    </div>
    <p class="abs small" style="left:1100px;top:290px;width:692px">${t.colors.text}</p>
    ${bars.join('')}
  `, { num: false });
}

// 11 — typography
add('', `
  ${eyebrow(t.type.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:140px;width:800px">${t.type.title}</h2>
  <p class="abs" style="left:110px;top:250px;font-size:520px;line-height:1;font-weight:300;letter-spacing:-.06em">Aa</p>
  <p class="abs body" style="left:128px;top:800px;width:640px">${t.type.text}</p>
  <p class="abs small" style="left:128px;top:930px;width:640px;display:flex;gap:12px;align-items:center"><i class="sun" style="font-size:42px"></i>${t.type.local}</p>
  <div class="abs" style="left:900px;top:300px;width:892px">
    <div style="display:flex;gap:44px;padding-bottom:30px;border-bottom:1px solid var(--line)">${t.type.weights.map((w, i) => `<p style="font-size:30px;font-weight:${[300, 400, 500][i]};letter-spacing:-.02em">${w}</p>`).join('')}</div>
    <p class="label" style="margin-top:40px">${t.type.specimen[0][0]} · 84 px</p>
    <p style="font-size:84px;line-height:1.02;font-weight:300;letter-spacing:-.045em;margin-top:14px">${t.type.specimen[0][1]}</p>
    <p class="label" style="margin-top:44px">${t.type.specimen[1][0]} · 44 px</p>
    <p style="font-size:44px;line-height:1.05;font-weight:300;letter-spacing:-.035em;margin-top:12px">${t.type.specimen[1][1]}</p>
    <p class="label" style="margin-top:44px">${t.type.specimen[2][0]} · 17 px</p>
    <p style="font-size:21px;line-height:1.6;margin-top:12px;width:640px">${t.type.specimen[2][1]}</p>
  </div>
`);

// 12 — shape & details: real components, drawn with the site's rules
{
  const cell = (label, html, span = 1) => `<div style="grid-column:span ${span};padding:26px 0 30px;border-bottom:1px solid #DCDCD8"><p class="label">${label}</p><div style="margin-top:20px;display:flex;gap:14px;align-items:center;flex-wrap:wrap">${html}</div></div>`;
  const acc = (q, open) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:24px;padding:16px 0;border-top:1px solid #DCDCD8;width:100%"><span style="font-size:20px">${q}</span><span class="ui-sq ${open ? 'ui-minus' : 'ui-arrow'}" style="width:40px;height:40px;font-size:22px">${open ? '−' : '+'}</span></div>`;
  add('slide--surface', `
    ${eyebrow(t.form.eyebrow)}
    <h2 class="abs h2" style="left:128px;top:140px;width:560px">${t.form.title}</h2>
    <p class="abs body" style="left:128px;top:330px;width:500px">${t.form.text}</p>
    ${glow(300, 760, 420, .85)}
    <div class="abs art" style="left:260px;top:720px;width:80px;height:80px;border-radius:50%;background:var(--sun)"></div>
    <div class="abs" style="left:760px;top:130px;width:1032px;display:grid;grid-template-columns:1fr 1fr;column-gap:56px;border-top:1px solid #DCDCD8">
      ${cell(t.form.labels[0], '<span class="ui-btn">Kostenlose Beratung</span><span class="ui-btn ui-btn--line">Angebot anfragen</span>')}
      ${cell(t.form.labels[1], '<span style="background:var(--ink);padding:14px;display:flex;gap:18px;align-items:center"><span class="ui-btn ui-btn--light">Kontakt aufnehmen</span><span style="color:#fff;font-size:17px;text-decoration:underline;text-underline-offset:.3em">0821 0000000</span></span>')}
      ${cell(t.form.labels[2], '<span class="ui-sq ui-plus">+</span><span class="ui-sq ui-x">×</span><span class="ui-sq ui-arrow">←</span><span class="ui-sq ui-arrow">→</span><span class="ui-sq ui-plus" style="font-size:18px">▶</span>')}
      ${cell(t.form.labels[3], '<span class="ui-chip is-on">Einfamilienhaus</span><span class="ui-chip">Doppelhaus</span><span class="ui-chip">Reihenhaus</span>')}
      ${cell(t.form.labels[4], '<span style="display:block;width:100%"><span style="font-size:15px;display:block;margin-bottom:10px">PLZ / Ort *</span><span class="ui-input">86150 Augsburg</span></span>')}
      ${cell(t.form.labels[5], '<span style="display:block;width:100%"><span style="font-size:15px;display:block;margin-bottom:14px">Schritt 2 von 5</span><span style="display:block;height:2px;background:#DCDCD8"><span style="display:block;width:40%;height:2px;background:var(--sun)"></span></span><span class="eyebrow" style="margin-top:26px">Leistungen</span></span>')}
      ${cell(t.form.labels[6], acc('Lohnt sich eine Photovoltaikanlage in meiner Region?', false) + acc('Welche staatlichen Förderungen und Zuschüsse gibt es für Photovoltaik?', true), 2)}
    </div>
  `);
}

// 13 — one wow per page
{
  const shots = [S('home-region'), S('pv-ef-1'), S('speicher-ef-crop'), S('projects'), S('blog'), S('404')];
  const pos = ['80% 60%', '50% 45%', '30% 30%', '50% 50%', '50% 45%', '50% 50%'];
  add('slide--glow', `
    ${eyebrow(t.wow.eyebrow)}
    <h2 class="abs h2" style="left:128px;top:140px;width:1664px">${t.wow.title}</h2>
    ${t.wow.tiles.map(([k, v], i) => {
      const x = 128 + (i % 3) * 568, y = 300 + Math.floor(i / 3) * 336;
      return `${crop({ src: shots[i], x, y, w: 528, h: 226, pos: pos[i], style: 'box-shadow:var(--shadow-dark)' })}
        <p class="abs label accent-text" style="left:${x}px;top:${y + 244}px">${k}</p>
        <p class="abs" style="left:${x}px;top:${y + 268}px;font-size:22px;width:528px">${v}</p>`;
    }).join('')}
    <p class="abs small" style="left:128px;bottom:56px">${t.wow.note}</p>
  `);
}

// 14 — home hero
add('', `
  ${eyebrow(t.hero.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:170px;width:560px">${t.hero.title}</h2>
  <p class="abs body" style="left:128px;top:450px;width:520px">${t.hero.text}</p>
  <ul class="abs rows" style="left:128px;top:660px;width:520px;list-style:none">${t.hero.points.map((p) => `<li style="padding:16px 0;font-size:20px;display:flex;gap:14px;align-items:center"><i class="sun" style="font-size:40px"></i>${p}</li>`).join('')}</ul>
  <div class="scene" style="perspective:2600px;perspective-origin:40% 50%">
    ${win({ src: S('home-hero'), x: 720, y: 200, w: 1000, h: 625, style: 'transform:rotateY(-14deg) rotateX(3deg)' })}
    ${phone({ src: S('m-home'), x: 1480, y: 380, w: 260, style: 'transform:rotateY(-14deg) rotateX(3deg) translateZ(160px)' })}
  </div>
`);

// 15 — services explorer
add('', `
  ${eyebrow(t.explorer.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:170px;width:540px">${t.explorer.title.replace(/\. /g, '.<br>')}</h2>
  <p class="abs body" style="left:128px;top:400px;width:440px">${t.explorer.text}</p>
  ${win({ src: S('home-explorer-pick'), url: 'nobil-solar.de/#leistungen', x: 672, y: 170, w: 1120, h: 700, cut: 50 })}
`);

// 16 — region (wow)
add('slide--dark', `
  ${eyebrow(t.region.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:120px;width:1100px">${t.region.title}</h2>
  <p class="abs body" style="left:1300px;top:128px;width:492px">${t.region.text}</p>
  ${crop({ src: S('home-region'), x: 180, y: 270, w: 1560, h: 810, pos: '50% 0' })}
`);

// 17 — home structure
{
  const H = 8480, tops = [0, 1422, 2395, 3079, 4212, 4991, 5439, 6323];
  const colW = 330, gap = 36, x0 = 1792 - 3 * colW - 2 * gap, y0 = 190, slice = Math.ceil(H / 3), k = colW / 1440, colH = Math.round(slice * k);
  const cols = [0, 1, 2].map((c) => `<div class="sheet art" style="left:${x0 + c * (colW + gap)}px;top:${y0}px;width:${colW}px;height:${colH}px"><img decoding="sync" src="${S('home-full')}" alt="" style="margin-top:${-Math.round(c * slice * k)}px"></div>`);
  const marks = tops.map((top, i) => {
    const c = Math.floor(top / slice), y = y0 + Math.round((top - c * slice) * k);
    return `<div class="abs" style="left:${x0 + c * (colW + gap) - 15}px;top:${y + 8}px;width:30px;height:30px;background:var(--sun-strong);color:#fff;font-size:14px;font-weight:500;display:grid;place-items:center">${i + 1}</div>`;
  });
  add('slide--surface', `
    ${eyebrow(t.structure.eyebrow)}
    <h2 class="abs h2" style="left:128px;top:140px;width:560px">${t.structure.title.replace(/\. /g, '.<br>')}</h2>
    <ol class="abs rows" style="left:128px;top:440px;width:540px;list-style:none">${t.structure.items.map(([k2, q], i) => `<li style="display:grid;grid-template-columns:40px 210px 1fr;padding:13px 0;font-size:19px;align-items:baseline"><span class="accent-text" style="font-weight:500;font-size:15px">${pad(i + 1)}</span><span>${k2}</span><span class="muted">${q}</span></li>`).join('')}</ol>
    ${cols.join('')}${marks.join('')}
  `);
}

// 18 — PV: one day
add('slide--glow', `
  ${eyebrow(t.day.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:140px;width:1000px">${t.day.title}</h2>
  <p class="abs body" style="left:1260px;top:150px;width:532px">${t.day.text}</p>
  ${t.day.stops.map(([time, title, line], i) => {
    const x = 128 + i * 423;
    return `${crop({ src: S(`pv-ef-${i + 1}`), x, y: 310, w: 395, h: 398, pos: '50% 50%', style: 'box-shadow:var(--shadow-dark)' })}
      <p class="abs label accent-text" style="left:${x}px;top:740px">${pad(i + 1)} · ${time}</p>
      <p class="abs h4" style="left:${x}px;top:772px">${title}</p>
      <p class="abs small" style="left:${x}px;top:816px;width:370px;font-size:18px">${line}</p>`;
  }).join('')}
`);

// 19 — service pages on phones
{
  const shots = ['m-pv', 'm-speicher', 'm-wp', 'm-wallbox', 'm-klima', 'm-ems'];
  add('', `
    ${eyebrow(t.services.eyebrow)}
    <h2 class="abs h2" style="left:128px;top:140px;width:1000px">${t.services.title}</h2>
    <p class="abs body" style="left:1260px;top:150px;width:532px">${t.services.text}</p>
    <div class="scene" style="perspective:2200px;perspective-origin:50% 30%">
      ${shots.map((s, i) => phone({ src: S(s), x: 150 + i * 276, y: 340 + (i % 2) * 36, w: 236, style: 'transform:rotateY(-16deg)' })).join('')}
    </div>
    ${t.services.names.map((n, i) => `<p class="abs label" style="left:${150 + i * 276}px;top:${880 + (i % 2) * 36}px">${n}</p>`).join('')}
  `);
}

// 20 — own stage per service
{
  const shots = ['speicher-ef-crop', 'wp-ef-crop', 'wallbox-ef-crop', 'klima-ef-crop', 'ems-ef-crop', 'pvm-vorort'];
  const pos = ['50% 50%', '50% 50%', '50% 50%', '50% 50%', '50% 70%', '50% 35%'];
  add('slide--glow', `
    ${eyebrow(t.stages.eyebrow)}
    <h2 class="abs h2" style="left:128px;top:140px;width:1664px">${t.stages.title}</h2>
    ${t.stages.tiles.map(([k, v], i) => {
      const x = 128 + (i % 3) * 568, y = 290 + Math.floor(i / 3) * 352;
      return `${crop({ src: S(shots[i]), x, y, w: 528, h: 266, pos: pos[i], style: 'box-shadow:var(--shadow-dark);outline:1px solid rgb(255 255 255/.08)' })}
        <p class="abs label accent-text" style="left:${x}px;top:${y + 284}px">${k}</p>
        <p class="abs" style="left:${x}px;top:${y + 308}px;font-size:21px">${v}</p>`;
    }).join('')}
  `);
}

// 21 — about & contact
add('', `
  ${eyebrow(t.people.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:140px;width:900px">${t.people.title}</h2>
  <p class="abs body" style="left:1200px;top:150px;width:592px">${t.people.text}</p>
  <div class="scene" style="perspective:2600px">
    ${win({ src: S('about-qualitaet'), url: 'nobil-solar.de/uber-uns/', x: 128, y: 320, w: 800, h: 520, style: 'transform:rotateY(9deg)' })}
    ${win({ src: S('kontakt'), url: 'nobil-solar.de/kontakt/', x: 992, y: 320, w: 800, h: 520, style: 'transform:rotateY(-9deg)' })}
  </div>
  ${t.people.labels.map((l, i) => `<p class="abs label" style="left:${[128, 992][i]}px;top:930px">${l}</p>`).join('')}
`);

// 22 — projects
add('', `
  ${eyebrow(t.projects.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:170px;width:520px">${t.projects.title.replace(/\. /g, '.<br>')}</h2>
  <p class="abs body" style="left:128px;top:420px;width:460px">${t.projects.text}</p>
  <div class="scene" style="perspective:2600px;perspective-origin:30% 50%">
    ${win({ src: S('projects'), url: 'nobil-solar.de/projects/', x: 640, y: 150, w: 920, h: 575, style: 'transform:rotateY(-10deg)' })}
    ${win({ src: S('project'), url: 'nobil-solar.de/project/bobingen/', x: 1110, y: 520, w: 580, h: 362, style: 'transform:rotateY(-10deg) translateZ(110px)' })}
  </div>
`);

// 23 — Ratgeber
add('slide--glow', `
  ${eyebrow(t.guide.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:170px;width:520px">${t.guide.title}</h2>
  <p class="abs body" style="left:128px;top:420px;width:460px">${t.guide.text}</p>
  <div class="scene" style="perspective:2600px;perspective-origin:30% 50%">
    ${win({ src: S('blog'), url: 'nobil-solar.de/blog/', x: 640, y: 150, w: 920, h: 575, style: 'transform:rotateY(-10deg)' })}
    ${win({ src: S('article'), url: 'nobil-solar.de/blog/photovoltaik-mit-oder-ohne-speicher/', x: 1110, y: 520, w: 580, h: 362, style: 'transform:rotateY(-10deg) translateZ(110px)' })}
  </div>
`);

// 24 — mobile first
{
  const shots = ['m-home', 'm-pv', 'm-quiz', 'm-kontakt', 'm-blog'];
  const pose = [[300, 18], [250, 9], [210, 0], [250, -9], [300, -18]];
  add('slide--glow', `
    ${eyebrow(t.mobile.eyebrow)}
    <h2 class="abs h2" style="left:128px;top:140px;width:900px">${t.mobile.title}</h2>
    <p class="abs body" style="left:1260px;top:150px;width:532px">${t.mobile.text}</p>
    <div class="scene" style="perspective:2000px;perspective-origin:50% 20%">
      ${shots.map((s, i) => phone({ src: S(s), x: 180 + i * 320, y: pose[i][0] + 60, w: 290, style: `transform:rotateY(${pose[i][1]}deg)` })).join('')}
    </div>
  `);
}

// 25 — funnel
{
  const shots = [['home-hero', '0% 0'], ['home-explorer-pick', '30% 45%'], ['home-kunden', '35% 50%'], ['home-quiz', '80% 40%'], ['quiz', '50% 30%'], ['danke', '0% 30%']];
  add('', `
    ${eyebrow(t.funnel.eyebrow)}
    <h2 class="abs h2" style="left:128px;top:140px;width:1200px">${t.funnel.title}</h2>
    <div class="abs art" style="left:128px;top:571px;width:1664px;height:1px;background:var(--ink)"></div>
    ${t.funnel.steps.map(([h, p], i) => {
      const x = 128 + i * 282;
      return `${crop({ src: S(shots[i][0]), x, y: 300, w: 256, h: 220, pos: shots[i][1], style: 'box-shadow:var(--shadow)' })}
        <div class="abs art" style="left:${x}px;top:553px;width:36px;height:36px;background:${i === 5 ? 'var(--sun-strong)' : 'var(--ink)'}"></div>
        <p class="abs" style="left:${x}px;top:553px;width:36px;height:36px;display:grid;place-items:center;color:#fff;font-size:15px;font-weight:500">${i + 1}</p>
        <p class="abs h4" style="left:${x}px;top:618px">${h}</p>
        <p class="abs small" style="left:${x}px;top:662px;width:244px;font-size:18px">${p}</p>`;
    }).join('')}
    <p class="abs lead" style="left:128px;top:880px;width:1300px;display:flex;gap:16px;align-items:center"><i class="sun" style="font-size:60px"></i>${t.funnel.note}</p>
  `);
}

// 26 — trust
add('', `
  ${eyebrow(t.trust.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:140px;width:1300px">${t.trust.title}</h2>
  <div class="abs" style="left:128px;top:300px;width:1664px;display:grid;grid-template-columns:repeat(4,1fr);gap:48px">
    ${t.trust.numbers.map(([n, l, pre], i) => `<div style="border-top:1px solid var(--ink);padding-top:30px"><p class="num" style="font-size:128px">${pre ? `<span style="font-size:32px;letter-spacing:-.01em;margin-right:12px">${pre}</span>` : ''}${n}${i === 0 ? '<i class="sun" style="font-size:128px;width:.12em;height:.12em;vertical-align:.62em;margin-left:.08em"></i>' : ''}</p><p class="body" style="margin-top:20px;color:var(--ink)">${l}</p></div>`).join('')}
  </div>
  <ul class="abs rows" style="left:128px;top:640px;width:700px;list-style:none">
    ${t.trust.facts.map((f) => `<li style="font-size:21px;padding:17px 0;display:flex;gap:14px;align-items:center"><i class="sun" style="font-size:40px"></i>${f}</li>`).join('')}
  </ul>
  <p class="abs small" style="left:128px;top:950px;width:700px">${t.trust.note}</p>
  ${crop({ src: S('home-kunden'), x: 880, y: 610, w: 912, h: 380, pos: '62% 58%', style: 'box-shadow:var(--shadow)' })}
`);

// 27 — tech
add('slide--glow', `
  ${eyebrow(t.tech.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:140px;width:1300px">${t.tech.title}</h2>
  <div class="abs" style="left:128px;top:330px;width:1664px;display:grid;grid-template-columns:repeat(3,1fr);gap:56px">
    ${t.tech.cols.map(([h, items]) => `<div><p class="h3" style="margin-bottom:26px">${h}</p><ul class="rows" style="list-style:none">${items.map((it) => `<li style="padding:18px 0;font-size:20px;line-height:1.4;display:flex;gap:14px"><i class="sun" style="font-size:40px;flex:none;translate:0 -3px"></i><span>${it}</span></li>`).join('')}</ul></div>`).join('')}
  </div>
  <p class="abs small" style="left:128px;top:900px;width:1300px">${t.tech.note}</p>
`);

// 28 — approval & next steps
add('', `
  ${eyebrow(t.next.eyebrow)}
  <h2 class="abs h2" style="left:128px;top:140px;width:1100px">${t.next.title}</h2>
  <div class="abs" style="left:128px;top:340px;width:1664px;display:grid;grid-template-columns:repeat(3,1fr);gap:48px">
    ${t.next.steps.map(([st, h, p], i) => `<div style="border-top:${i ? '1px solid var(--line)' : '3px solid var(--sun)'};padding-top:26px"><p class="label ${i ? '' : 'accent-text'}">${pad(i + 1)} · ${st}</p><p class="h3" style="margin:16px 0 14px">${h}</p><p class="small" style="font-size:19px">${p}</p></div>`).join('')}
  </div>
  <div class="abs art" style="left:128px;top:680px;width:1664px;height:290px;background:var(--surface)"></div>
  <p class="abs h4" style="left:176px;top:722px">${t.next.needsTitle}</p>
  <div class="abs" style="left:176px;top:800px;width:1568px;display:grid;grid-template-columns:repeat(4,1fr);gap:40px">
    ${t.next.needs.map((n, i) => `<p style="font-size:19px;line-height:1.45;border-top:1px solid var(--line);padding-top:16px"><span class="accent-text" style="font-weight:500;font-size:15px;display:block;margin-bottom:8px">${pad(i + 1)}</span>${n}</p>`).join('')}
  </div>
`);

// 29 — back cover
{
  const L = { x: 735, y: 300, h: 130 };
  const dot = logoDot(L.x, L.y, L.h);
  add('slide--dark', `
    <img decoding="sync" class="abs art" src="${S('cf-12.6')}" alt="" style="inset:0;width:1920px;height:1080px;object-fit:cover">
    <div class="abs art" style="inset:0;background:rgb(16 17 20/.82)"></div>
    ${glow(dot.x, dot.y, 520, .9)}
    <img decoding="sync" class="abs" src="${A('brand/logo-on-dark.svg')}" alt="nobil." style="left:${L.x}px;top:${L.y}px;height:${L.h}px">
    <p class="abs h-mega" style="left:0;width:1920px;text-align:center;top:520px;font-size:180px">${t.back.thanks}</p>
    <p class="abs" style="left:0;width:1920px;text-align:center;top:780px;font-size:22px;color:rgb(255 255 255/.8)">${t.author}</p>
    <p class="abs small" style="left:0;width:1920px;text-align:center;top:820px">${t.date}</p>
  `, { num: false });
}

const total = slides.length;
const html = `<!doctype html>
<html lang="${t.lang}" translate="no"><head><meta charset="utf-8"><title>${t.docTitle}</title>
<style>${[300, 400, 500].map(font).join('')}${fs.readFileSync(path.join(DIR, 'deck.css'), 'utf8')}</style></head>
<body>
${slides.map((s, i) => `<section class="slide ${s.cls}" data-n="${i + 1}">${s.html}${s.num ? `<span class="pageno">${pad(i + 1)} / ${pad(total)}</span>` : ''}</section>`).join('\n')}
</body></html>`;
fs.mkdirSync(path.join(DIR, 'out'), { recursive: true });
fs.writeFileSync(path.join(DIR, 'out', `deck-${lang}.html`), html);
console.log(`${total} slides → presentation/out/deck-${lang}.html`);
