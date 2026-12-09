// Energiemanagement around SMARTFOX (2026-11-19, market report step 6) — the sections of the three open variants.
// Data: s.ems in services/energiemanagement.mjs. ✓ user 2026-11-19: A „Drei Hebel“ on energiemanagement.html (gen-service.mjs);
// B „Tagesablauf“ and C „SMARTFOX zuerst“ stay on the kombi page until final approval. CSS: src/css/sections/ems.css.
import { icon, pic } from './home.mjs';
import { logo, PARTNERS } from './about.mjs';

const head = (d, id, { split = true } = {}) => `<div class="section-head${split ? ' section-head--split section-head--top' : ''}">
          <div><p class="eyebrow">${d.eyebrow}</p><h2 id="${id}">${d.title}</h2></div>
          <p>${d.intro}</p>
        </div>`;
const n2 = (i) => String(i + 1).padStart(2, '0');

// ---------- the three money levers (A) ----------
const levers = (s) => {
  const d = s.ems.levers;
  return `<section class="section" id="sparen" aria-labelledby="sparen-title">
      <div class="container">
        ${head(d, 'sparen-title')}
        <ol class="ems-levers" data-reveal-stagger>
          ${d.items.map((it, i) => `<li class="ems-lever" style="--i: ${i}">
            <span class="ems-lever__n" aria-hidden="true">${n2(i)}</span>
            <h3 class="ems-lever__title">${it.title}</h3>
            <p>${it.text}</p>
            <p class="ems-lever__uses"><span class="visually-hidden">Gesteuert: </span>${it.uses.map((u) => `<span>${u}</span>`).join('')}</p>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>`;
};

// ---------- § 14a explainer: one bar (11 kW → at least 4,2 kW) + the two modules ----------
const powerBar = (b) => `<figure class="ems-bar" data-reveal="fade" style="--min: ${(b.min / b.full).toFixed(3)}">
            <div class="ems-bar__row"><span class="ems-bar__label">${b.fullLabel}</span><span class="ems-bar__track"><span class="ems-bar__fill"></span></span><span class="ems-bar__kw">${String(b.full).replace('.', ',')} kW</span></div>
            <div class="ems-bar__row ems-bar__row--min"><span class="ems-bar__label">${b.minLabel}</span><span class="ems-bar__track"><span class="ems-bar__fill"></span></span><span class="ems-bar__kw">≥ ${String(b.min).replace('.', ',')} kW</span></div>
            <figcaption>${b.note}</figcaption>
          </figure>`;
const modules = (d) => `<ul class="ems-modules">
            ${d.modules.map((m) => `<li class="ems-module"><p class="ems-module__tag">${m.tag}</p><h3>${m.title}</h3><p>${m.text}</p></li>`).join('\n            ')}
          </ul>`;
const p14a = (s, { compact = false } = {}) => {
  const d = s.ems.p14a;
  const foot = `<div class="ems-14a__foot"><p>${d.more}</p><p>${d.local}</p><p class="ems-source">${d.source}</p></div>`;
  if (compact) {
    return `<section class="section" id="paragraf-14a" aria-labelledby="p14a-title">
      <div class="container ems-14a ems-14a--compact">
        <div class="section-head"><p class="eyebrow">${d.eyebrow}</p><h2 id="p14a-title">${d.title}</h2><p>${d.intro}</p></div>
        <div class="ems-14a__body">
          ${powerBar(d.bar)}
          <details class="ems-14a__more"><summary>Was Sie dafür bekommen ${icon('chevron-down')}</summary>
          ${modules(d)}
          ${foot}
          </details>
        </div>
      </div>
    </section>`;
  }
  return `<section class="section section--tint" id="paragraf-14a" aria-labelledby="p14a-title">
      <div class="container ems-14a">
        <div class="ems-14a__what">
          <div class="section-head"><p class="eyebrow">${d.eyebrow}</p><h2 id="p14a-title">${d.title}</h2><p>${d.intro}</p></div>
          ${powerBar(d.bar)}
        </div>
        <div class="ems-14a__get">
          <p class="ems-14a__sub">Was Sie dafür bekommen</p>
          ${modules(d)}
          ${foot}
        </div>
      </div>
    </section>`;
};

// ---------- SMARTFOX as the product (photo placeholder until the manufacturer shot is in) ----------
const product = (s, { withLevers = false } = {}) => {
  const d = s.ems.product;
  const sf = PARTNERS.find(([f]) => f === 'smartfox');
  return `<section class="section" id="smartfox" aria-labelledby="smartfox-title">
      <div class="container ems-prod">
        <figure class="ems-prod__media">
          <div class="prod-stage prod-stage--fill ems-prod__stage"${d.img.pos ? ` style="--pos: ${d.img.pos}"` : ''}>${pic(d.img.name, d.img.w, d.img.h, d.img.alt)}</div>
          <figcaption class="ems-source">${d.source}</figcaption>
        </figure>
        <div class="ems-prod__body">
          <div class="section-head"><p class="eyebrow">${d.eyebrow}</p><h2 id="smartfox-title">${d.title}</h2><p>${d.intro}</p></div>
          <div class="ems-prod__brand"><ul class="prod-logos" aria-label="Hersteller">${logo(sf)}</ul><p class="prod-brand">${d.brand}</p></div>
          ${withLevers ? `<ol class="ems-prod__levers">${s.ems.levers.items.map((it, i) => `<li><span class="ems-lever__n" aria-hidden="true">${n2(i)}</span><h3>${it.title}</h3><p>${it.text}</p></li>`).join('')}</ol>` : ''}
          <ul class="ems-prod__facts">${d.facts.map((f) => `<li>${icon('check')}${f}</li>`).join('')}</ul>
          <a class="btn" href="#quiz">${d.cta}</a>
        </div>
      </div>
    </section>`;
};

// ---------- B „Tagesablauf": a schematic 24 h chart (sun, price, who charges when) ----------
const day = (s) => {
  const d = s.ems.day;
  const cells = (arr, cls) => arr.map((v, h) => `<span class="${cls}" style="--v: ${v / 5}" data-h="${h}"></span>`).join('');
  const runs = (r) => r.runs.map(([a, b, kind]) => `<span class="ems-day__run ems-day__run--${kind}" style="--a: ${a + 1}; --b: ${b + 1}"><span class="visually-hidden">${a}–${b} Uhr: ${d.legend.find(([k]) => k === kind)[1]}</span></span>`).join('');
  return `<section class="section" id="tagesablauf" aria-labelledby="tag-title">
      <div class="container">
        ${head(d, 'tag-title')}
        <figure class="ems-day" aria-labelledby="tag-title">
          <div class="ems-day__grid">
            <p class="ems-day__label">Solarstrom</p><div class="ems-day__track ems-day__track--bars" aria-hidden="true">${cells(d.sun, 'ems-day__sun')}</div>
            <p class="ems-day__label">Strompreis <small>(dynamisch)</small></p><div class="ems-day__track ems-day__track--bars" aria-hidden="true">${cells(d.price, 'ems-day__price')}</div>
            ${d.rows.map((r) => `<p class="ems-day__label">${r.label}</p><div class="ems-day__track ems-day__track--runs">${runs(r)}</div>`).join('\n            ')}
            <span></span><p class="ems-day__hours" aria-hidden="true">${[0, 6, 12, 18, 24].map((h) => `<span style="--a: ${h + 1}">${h} Uhr</span>`).join('')}</p>
          </div>
          <figcaption class="ems-day__legend">${d.legend.map(([k, t]) => `<span><i class="ems-day__key ems-day__key--${k}"></i>${t}</span>`).join('')}<span class="ems-source">Schematische Darstellung, keine echten Preise.</span></figcaption>
        </figure>
        <ol class="ems-day__moments">
          ${d.moments.map((m) => `<li><p class="eyebrow">${m.time}</p><p>${m.text}</p></li>`).join('\n          ')}
        </ol>
      </div>
    </section>`;
};

/** Products-slot variants for the Energiemanagement kombi page; `rest` = the current Fronius line-up (kept in every variant). */
export const emsVariants = (rest) => ({
  levers: (s) => [levers(s), product(s), p14a(s), rest(s)].join('\n\n    '),
  day: (s) => [day(s), product(s), p14a(s, { compact: true }), rest(s)].join('\n\n    '),
  product: (s) => [product(s, { withLevers: true }), p14a(s, { compact: true }), rest(s)].join('\n\n    '),
  current: rest,
});
export const EMS_LABELS = { levers: 'A „Drei Hebel“', day: 'B „Tagesablauf“', product: 'C „SMARTFOX zuerst“', current: 'Vorher: nur Fronius-Komponenten' };
