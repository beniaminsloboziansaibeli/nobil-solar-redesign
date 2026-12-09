// Home „Unsere Top-Produkte“ (task 3c.5, 2026-11-17) — the products come from the service pages' showcase data
// (products.showcase.leads), so name, photo, figure and link have one source. Which products, in which order:
// TOP_PRODUCTS below (later an ACF option on the Home page). ✓ user 2026-11-17: C „Bühne“ (A „Raster“, B „Leiste“ kept on home-kombi).
// Section copy: NEU – bitte prüfen.
import { logo, PARTNERS } from './about.mjs';
import { icon, pic } from './home.mjs';
import { waermepumpe } from './services/waermepumpe.mjs';
import speicher from './services/stromspeicher.mjs';
import klima from './services/klimaanlage.mjs';
import pv from './services/photovoltaik.mjs';
import notstrom from './services/notstrom.mjs';

/** ✓ The products on the Home page, in this order — keys of any page's `products.showcase.leads`. */
export const TOP_PRODUCTS = ['bosch-5800i', 'fronius-reserva', 'daikin-perfera', 'aiko-neostar']; // PV: AIKO (user 2026-11-19, was Heckert ZEUS) // Wärmepumpe: Bosch (user 2026-11-17)
/** Home pictures per product (user 2026-11-17: „more interesting photos“) — manufacturer photos only:
 *  photo = the product in its setting · photo + product = a lifestyle photo with the cut-out in front · studio = the cut-out on a lit stage. */
const HOME_MEDIA = {
  'bosch-5800i': { photo: { name: 'ambient/bosch-compress-5800i-terrasse', w: 1486, h: 836, pos: '22%', alt: 'Bosch Compress 5800i AW vor einer Holzfassade auf der Terrasse' } },
  'viessmann-250-a': { photo: { name: 'ambient/viessmann-vitocal-250-a-wand', w: 1920, h: 1080, alt: 'Viessmann Vitocal 250-A, Außeneinheit vor der Hauswand' } },
  'fronius-reserva': { studio: true },
  'daikin-perfera': { photo: { name: 'ambient/daikin-perfera-wohnzimmer', w: 1000, h: 1333, pos: '50% 22%', posWide: '50% 13%', alt: 'Wohnzimmer mit Daikin Perfera Klimaanlage an der Wand' } }, // portrait photo; posWide = crop for the 2:1 stage (C2)
  'aiko-neostar': { photo: { name: 'ambient/fronius-haus-24-7', w: 1920, h: 1080, pos: '50% 30%', alt: 'Einfamilienhaus mit Photovoltaikanlage im Garten' } },
  'heckert-zeus': { photo: { name: 'ambient/fronius-haus-24-7', w: 1920, h: 1080, pos: '50% 30%', alt: 'Einfamilienhaus mit Photovoltaikanlage im Garten' } }, // a black module in front of the photo read as a black slab → photo alone
};
/** Brand strip: the lead brands first (owners 2026-11-17), then the others we install. Files from the partner logos. */
export const BRAND_STRIP = { lead: ['bosch.svg', 'viessmann', 'daikin.svg', 'fronius'], more: ['aiko.svg', 'heckert-solar.svg', 'bauer-solar.svg', 'solax', 'midea', 'dvi'] };

// every lead product of every page → one catalog entry
const CATALOG = Object.fromEntries([waermepumpe, speicher, klima, pv, notstrom].flatMap((s) => {
  const sc = s.products.showcase;
  const brands = s.products.brands || sc.brands;
  return Object.entries(sc.leads).map(([key, L]) => {
    const b = brands.find((x) => x.id === L.brand);
    const m = b.models[L.model ?? b.lead ?? 0];
    const hero = L.tiles.find((t) => t.size === 'hero');
    const badge = L.tiles.find((t) => t.type === 'badge');
    return [key, { key, service: s.name, url: `${s.url}#module`, b, m, hero, badge }];
  });
}));
export const topProducts = (keys = TOP_PRODUCTS) => keys.map((k) => CATALOG[k]).filter(Boolean);

const brandMark = (b) => {
  const entry = PARTNERS.find(([file]) => file === b.logo);
  return entry ? logo(entry).replace(/^<li[^>]*>|<\/li>$/g, '') : `<span class="brand-wordmark">${b.name}</span>`;
};
const figure = (r) => { const f = /[–-]$/.test(r.pre || '') ? { ...r, pre: '', num: `${r.pre}${r.num}` } : r; return `<p class="tp-num">${f.pre ? `<small>${f.pre} </small>` : ''}${f.num}<small>${f.unit || ''}</small></p><p class="tp-label">${f.label}</p>`; };
const cutout = (p) => `<figure class="tp-media${p.m.img.fill ? ' is-fill' : ''}">${pic(p.m.img.name, p.m.img.w, p.m.img.h, p.m.img.alt)}</figure>`;
const productImg = (p) => `<span class="tp-product">${pic(p.m.img.name, p.m.img.w, p.m.img.h, p.m.img.alt)}</span>`;
const photo = (p) => {
  const h = HOME_MEDIA[p.key] || {};
  if (h.studio) return `<figure class="tp-media is-studio">${productImg(p)}</figure>`;
  const ph = h.photo || (p.hero.cut ? null : { ...p.hero.img, pos: p.hero.pos });
  if (!ph) return cutout(p);
  const style = [ph.pos && `--pos: ${ph.pos}`, ph.posWide && `--pos-wide: ${ph.posWide}`].filter(Boolean).join('; ');
  return `<figure class="tp-media is-photo${h.product ? ' has-product' : ''}"${style ? ` style="${style}"` : ''}>${pic(ph.name, ph.w, ph.h, ph.alt)}${h.product ? productImg(p) : ''}</figure>`;
};
// pick-list thumbnail: the scene when there is one, else the cut-out
const thumb = (p) => { const ph = HOME_MEDIA[p.key]?.photo; return ph ? `<span class="tp-pick__img is-photo"${ph.pos ? ` style="--pos: ${ph.pos}"` : ''}>${pic(ph.name, ph.w, ph.h, '')}</span>` : `<span class="tp-pick__img">${pic(p.m.img.name, p.m.img.w, p.m.img.h, '')}</span>`; };
const body = (p, { lede = false } = {}) => `<div class="tp-body">
              <p class="brand-card__logo">${brandMark(p.b)}</p>
              <p class="prod-brand">${p.service}${p.badge && p.badge.title.length <= 20 ? ` · <span class="tp-badge">${p.badge.title}</span>` : ''}</p>
              <h3 class="tp-name"><a href="${p.url}">${p.m.name}</a></h3>
              ${lede ? `<p class="tp-lede">${p.b.profile}</p>` : ''}
              <div class="tp-figure">${figure(p.m.figure)}</div>
              <span class="tp-more" aria-hidden="true">Mehr zu ${p.service} ${icon('arrow-right')}</span>
            </div>`;

const strip = () => `<div class="tp-brands">
          <p class="tp-brands__label">Marken, die wir installieren</p>
          <ul class="tp-brands__lead">${BRAND_STRIP.lead.map((f) => logo(PARTNERS.find(([file]) => file === f))).join('')}</ul>
          <ul class="tp-brands__more">${BRAND_STRIP.more.map((f) => logo(PARTNERS.find(([file]) => file === f))).join('')}</ul>
        </div>`;
const head = (k) => `<div class="section-head section-head--split">
          <div><p class="eyebrow">Unsere Top-Produkte</p><h2 id="produkte-title${k}">Markenprodukte, die wir planen und installieren</h2></div>
          <p>Von der Wärmepumpe bis zum Solarmodul: Wir setzen auf Hersteller, denen wir vertrauen – und installieren alles aus einer Hand.</p>
        </div>`;

// A „Raster“: four large tiles, 2 × 2 from tablet on — the product on a quiet field, the whole tile is the link
const raster = (k = '') => `<section class="section top-products tp-raster" id="produkte${k}" aria-labelledby="produkte-title${k}">
      <div class="container">
        ${head(k)}
        <ul class="tp-grid">
          ${topProducts().map((p) => `<li class="tp-card">
            ${cutout(p)}
            ${body(p)}
          </li>`).join('\n          ')}
        </ul>
        ${strip()}
      </div>
    </section>`;

// B „Leiste“: large photo cards in a horizontal rail (swipe / scroll), the rail runs to the screen edge
const leiste = (k = '') => `<section class="section top-products tp-leiste" id="produkte${k}" aria-labelledby="produkte-title${k}">
      <div class="container">${head(k)}</div>
      <ul class="tp-rail" tabindex="0" aria-label="Top-Produkte">
        ${topProducts().map((p) => `<li class="tp-card tp-card--photo">
          ${photo(p)}
          ${body(p, { lede: true })}
        </li>`).join('\n        ')}
      </ul>
      <div class="container">${strip()}</div>
    </section>`;

// C „Bühne“: one product large (its page's hero photo), the others as a list beside it — a click switches the stage
const buehne = (k = '', { gross = false } = {}) => {
  const list = topProducts();
  return `<section class="section top-products tp-buehne${gross ? ' tp-buehne--gross' : ''}" id="produkte${k}" aria-labelledby="produkte-title${k}">
      <div class="container">
        ${head(k)}
        <div class="tp-stage" data-module="switcher">
          <div class="tp-stage__main">
            ${list.map((p, i) => `<div class="tp-stage__panel" data-panel="tp${k}-${p.key}"${i ? ' hidden' : ''}>
              ${photo(p)}
              ${body(p, { lede: true })}
            </div>`).join('\n            ')}
          </div>
          <ul class="tp-stage__list">
            ${list.map((p, i) => `<li><button class="tp-pick" type="button" data-switch="tp${k}-${p.key}" aria-pressed="${i === 0}">
              ${thumb(p)}
              <span class="tp-pick__text"><span class="prod-brand">${p.service}</span><span class="tp-pick__name">${p.b.name} ${p.m.name}</span></span>
            </button></li>`).join('\n            ')}
          </ul>
        </div>
        ${strip()}
      </div>
    </section>`;
};

export const TOP_VARIANTS = { raster, leiste, buehne, buehneGross: (k = '') => buehne(k, { gross: true }) };
