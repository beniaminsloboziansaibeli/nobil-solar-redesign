// Kontakt + Vielen Dank (task 3.4) — copy from docs/content/kontakt.md + vielen-dank.md + CONTENT.md (contacts, hours).
// Address (owner answers 2026-10-25): only the Firmensitz Musterstraße 1 — no office/showroom address is shown.
// No Google Maps embed (DSGVO): our own dot map with the Augsburg sun + „Route planen" links that open Google Maps on click.
// Variants (Kontakt top): A „Zweispaltig" (ways left, form right) · B „Wege zuerst" (three big ways, form below).
import { hx, hy, MH, MW, mapSvg, pct, steps } from './home-data.mjs';
import { contactForm, icon, TEL } from './home.mjs';

const WAYS = [
  { id: 'tel', label: 'Telefon', value: '0821 0000000', href: 'tel:+498210000000', icon: 'phone', note: 'Mo–Sa, 07:30–18:00 Uhr' },
  { id: 'wa', label: 'WhatsApp', value: '0160 0000000', href: 'https://wa.me/491600000000', icon: 'whatsapp', note: 'Nachricht schreiben', ext: true },
  { id: 'mail', label: 'E-Mail', value: 'info@example.com', href: 'mailto:info@example.com', icon: 'mail', note: 'E-Mail schreiben' },
];
const HOURS = 'Montag–Samstag: 07:30–18:00 Uhr · Sonntag: geschlossen';
const ADDRESSES = [
  { label: 'Nobil GmbH – Augsburg', street: 'Musterstraße 1', city: '86150 Augsburg', maps: 'https://www.google.com/maps?cid=12254030924260489771' },
];

export const KONTAKT_PAGE = {
  title: 'Kontakt | Nobil Solar – Ihre Solarfirma in Augsburg &amp; Umgebung',
  description: 'Kontaktieren Sie uns für eine unverbindliche Beratung oder System-Berechnung. Adresse, Telefon &amp; E-Mail – wir sind für Ihre Solarprojekte da.',
};
export const DANKE_PAGE = { title: 'Vielen Dank für Ihre Anfrage! | Nobil Solar', robots: 'noindex' }; // noindex: NEU (live has none)

const intro = (k = '') => `<nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="/kontakt/" aria-current="page">Kontakt</a></li></ol>
          </nav>
          <p class="eyebrow">Kontakt</p>
          <h1 class="contact-top__title" id="hero-title${k}">Kontakt</h1>
          <p class="contact-top__lead">Sie planen eine Solaranlage, einen Stromspeicher oder eine Wärmepumpe? Rufen Sie uns an oder schreiben Sie uns – wir beraten Sie unverbindlich.</p>`; // lead NEU – bitte prüfen (AUDIT 6.8; meta description stays)

const formBlock = (k = '') => `<h2 id="form-title${k}">Wir freuen uns auf Ihre Nachricht</h2>
          <p>Hinterlassen Sie uns eine Nachricht – unsere Experten melden sich schnell bei Ihnen.</p>
          ${k ? contactForm({ message: true }).replaceAll('kf-', `kf${k}-`) : contactForm({ message: true })}`;

// ---------- A „Zweispaltig": intro + ways as rows (left), form on a surface panel (right) — everything in the first view ----------
const topA = (k = '') => `<section class="contact-top contact-top--a" aria-labelledby="hero-title${k}">
      <div class="container">
        <div class="contact-top__grid">
          <div class="contact-top__text">
          ${intro(k)}
          <ul class="contact-ways" aria-label="So erreichen Sie uns">
            ${WAYS.map((w) => `<li><a class="contact-ways__row" href="${w.href}"${w.ext ? ' rel="noopener"' : ''}><span class="contact-ways__label">${icon(w.icon)}${w.label}</span><span class="contact-ways__value">${w.value}</span></a></li>`).join('\n            ')}
          </ul>
          <p class="contact-top__hours">${icon('clock')}${HOURS}</p>
          </div>
          <div class="contact-top__form contact-panel" id="kontakt${k}">
          ${formBlock(k)}
          </div>
        </div>
      </div>
    </section>`;

// ---------- B „Wege zuerst": intro, three big ways side by side (hairline on top), then the form full width ----------
const topB = (k = '') => `<section class="contact-top contact-top--b" aria-labelledby="hero-title${k}">
      <div class="container">
        <div class="contact-top__text">
          ${intro(k)}
        </div>
        <ul class="contact-big" aria-label="So erreichen Sie uns">
          ${WAYS.map((w) => `<li>
            <a class="contact-big__item" href="${w.href}"${w.ext ? ' rel="noopener"' : ''}>
              <span class="icon-btn icon-btn--accent icon-btn--s" aria-hidden="true">${icon(w.icon)}</span>
              <span class="contact-big__label">${w.label}</span>
              <span class="contact-big__value">${w.value.includes('@') ? w.value.replace('@', '@<wbr><span>') + '</span>' : w.value}</span>
              <span class="contact-big__note">${w.note}</span>
            </a>
          </li>`).join('\n          ')}
        </ul>
        <div class="split split--list-aside contact-top__below">
          <div class="contact-top__form" id="kontakt${k}">
          ${formBlock(k)}
          </div>
          <p class="contact-top__hours">${icon('clock')}${HOURS}</p>
        </div>
      </div>
    </section>`;

// ---------- shared: the dot map with the Augsburg sun (no pins, no embed) + the address ----------
const mapStage = `<div class="region-map">
          <div class="region-map__stage" style="--mw:${MW};--mh:${MH};--hqx:${pct(hx, MW)};--hqy:${pct(hy, MH)}">
            ${mapSvg().replace('class="rg-map__dots"', 'class="region-map__dots"')}
            <span class="region-map__state" style="left:20%;top:90%" aria-hidden="true">Baden-Württemberg</span>
            <span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
            <span class="region-map__hq" style="left:${pct(hx, MW)};top:${pct(hy, MH)}" role="img" aria-label="Unser Standort: Augsburg"><span class="region-map__label" aria-hidden="true">Augsburg</span></span>
          </div>
        </div>`;
const addresses = ADDRESSES.map((a) => `<address class="standorte__address">
            <strong>${a.label}</strong>
            ${a.street}<br>${a.city}
            <a class="link-arrow" href="${a.maps}" rel="noopener">Route planen ${icon('arrow-right')}</a>
          </address>`).join('\n          ');
const mapsNote = '<p class="standorte__note">„Route planen“ öffnet Google Maps.</p>';

// ---------- So finden Sie uns (A, B, C): addresses + map ----------
const standorte = (k = '') => `<section class="section section--end" id="standorte${k}" aria-labelledby="standorte-title${k}">
      <div class="container split split--text-media standorte">
        <div class="standorte__text">
          <h2 id="standorte-title${k}">Nobil Solar in Augsburg</h2>
          <p>Wir sind in Bayern und Baden-Württemberg für Sie im Einsatz.</p>
          ${addresses}
          ${mapsNote}
        </div>
        ${mapStage}
      </div>
    </section>`;

// ---------- C „Dunkel + Panel": intro + ways on a graphite band, the white form panel hangs over its lower edge (EKD) ----------
// The band is the text cell itself, painted full-bleed (border-image) — so the panel stays outside the dark token remap.
const topC = (k = '') => `<section class="contact-top contact-top--c" aria-labelledby="hero-title${k}">
      <div class="container contact-c__grid">
        <div class="contact-top__text contact-c__band on-dark">
          ${intro(k)}
          <ul class="contact-ways" aria-label="So erreichen Sie uns">
            ${WAYS.map((w) => `<li><a class="contact-ways__row" href="${w.href}"${w.ext ? ' rel="noopener"' : ''}><span class="contact-ways__label">${icon(w.icon)}${w.label}</span><span class="contact-ways__value">${w.value}</span></a></li>`).join('\n            ')}
          </ul>
          <p class="contact-top__hours">${icon('clock')}${HOURS}</p>
        </div>
        <div class="contact-top__form contact-panel contact-c__panel" id="kontakt${k}">
          ${formBlock(k)}
        </div>
      </div>
    </section>`;

// ---------- D „Karte dunkel": graphite band = intro, big ways and the glowing map (the sun on Augsburg);
// below on white: the form left, addresses + hours right. Replaces „So finden Sie uns". ----------
const topD = (k = '') => `<section class="contact-top contact-top--d" aria-labelledby="hero-title${k}">
      <div class="contact-d__band on-dark">
        <div class="container contact-d__grid">
          <div class="contact-top__text">
          ${intro(k)}
          <ul class="contact-ways" aria-label="So erreichen Sie uns">
            ${WAYS.map((w) => `<li><a class="contact-ways__row" href="${w.href}"${w.ext ? ' rel="noopener"' : ''}><span class="contact-ways__label">${icon(w.icon)}${w.label}</span><span class="contact-ways__value">${w.value}</span></a></li>`).join('\n            ')}
          </ul>
          </div>
          ${mapStage}
        </div>
      </div>
    </section>

    <section class="section section--end" aria-labelledby="form-title${k}">
      <div class="container split split--list-aside contact-d__below">
        <div class="contact-top__form" id="kontakt${k}">
          ${formBlock(k)}
        </div>
        <aside class="standorte__text" aria-labelledby="standorte-title${k}">
          <h2 class="contact-d__h" id="standorte-title${k}">Nobil Solar in Augsburg</h2>
          ${addresses}
          <p class="contact-top__hours">${icon('clock')}${HOURS}</p>
          ${mapsNote}
        </aside>
      </div>
    </section>`;

/** Kontakt main content per variant (a/b/c = top + „So finden Sie uns"; d brings its own). `k` suffixes ids on the kombi page. */
export const KONTAKT_VARIANTS = {
  a: (k = '') => `${topA(k)}\n\n    ${standorte(k)}`,
  b: (k = '') => `${topB(k)}\n\n    ${standorte(k)}`,
  c: (k = '') => `${topC(k)}\n\n    ${standorte(k)}`,
  d: (k = '') => topD(k),
};

// ---------- Vielen Dank: confirmation, the next steps (Home „So arbeiten wir" data), phone for the impatient, links ----------
// dark: the head sits on a graphite band and the sun glows (B); light = A
export const dankeMain = ({ dark = false, k = '' } = {}) => `<section class="section section--end thanks${dark ? ' thanks--dark' : ''}" aria-labelledby="hero-title${k}">
      ${dark ? '<div class="thanks__band on-dark">' : ''}<div class="container">
        <div class="thanks__head">
          <span class="thanks__sun" aria-hidden="true">${icon('check')}</span>
          <h1 class="thanks__title" id="hero-title${k}">Vielen Dank! Wir kümmern uns um Ihre Anfrage.</h1>
          <p class="thanks__lead">Wir werden uns in Kürze mit Ihnen in Verbindung setzen.</p>
        </div>
      ${dark ? '</div></div><div class="container">' : ''}

        <div class="thanks__body">
          <section aria-labelledby="next-title${k}">
            <h2 class="thanks__h2" id="next-title${k}">So geht es weiter</h2>
            <ol class="benefits thanks__steps">
              ${steps.map((s, i) => `<li class="benefits__group">
                <span class="benefits__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
                <h3>${s.title}</h3>
                <p>${s.text}</p>
                <span class="steps__tag">${s.tag}</span>
              </li>`).join('\n              ')}
            </ol>
          </section>

          <aside class="thanks__call" aria-labelledby="call-title${k}">
            <h2 class="thanks__h2" id="call-title${k}">Persönliche Beratung? Wir sind für Sie da!</h2>
            <p>Rufen Sie uns an: ${TEL}<br>Mo–Sa, 07:30–18:00 Uhr</p>
            <a class="btn btn--secondary" href="https://wa.me/491600000000" rel="noopener">${icon('whatsapp')} WhatsApp schreiben</a>
          </aside>
        </div>

        <nav class="thanks__more" aria-labelledby="more-title${k}">
          <h2 class="eyebrow" id="more-title${k}">In der Zwischenzeit</h2>
          <ul class="link-rows">
            <li><a class="link-row" href="/blog/"><span class="link-row__title">Ratgeber</span>${icon('arrow-right')}</a></li>
            <li><a class="link-row" href="/projects/"><span class="link-row__title">Projekte</span>${icon('arrow-right')}</a></li>
            <li><a class="link-row" href="/uber-uns/"><span class="link-row__title">Über uns</span>${icon('arrow-right')}</a></li>
          </ul>
        </nav>
      </div>
    </section>`;
