// Projekte (task 3.5) — list /projects/ + single /project/<slug>/. The six real customers with video (home-data T) are the
// projects: the live single pages are empty placeholders („Project 2", slugs project-2 …), so every project gets a speaking
// slug = its town (NEU, old slugs → 301 in Phase 4, see CONTENT.md). Specs (kWp, Speicher, Komponenten, Montage) are
// unknown → [[TODO]] until OPEN-QUESTIONS Q15 is answered. No project photos yet → media-ph P<n>-<i> (MEDIA.md).
// Wow (DESIGN §7c): every project as a pin on the region dot map, a card opens on click (module switcher).
// Variants: list top A „Hell" / B „Dunkel" · list body „Raster" (cards) / „Reihen" (video rows) · single A „Video" / B „Galerie".
import { alt, firstSentence, hx, hy, MH, MW, mapSvg, pad, pct, poster, project, T, ytUrl } from './home-data.mjs';
import { contactForm, contactPanel, icon, requestBlock, stars, TEL } from './home.mjs';

const SLUG = { zw: 'bobingen', ag: 'augsburg', is: 'bergkirchen', th: 'muenchen', mu: 'lehrberg', ch: 'sachsen' };
// map position (town centre); dx/dy move the pin off the spot (map units), a hairline leads back. Sachsen: off the map.
const GEO = {
  zw: { lon: 10.8333, lat: 48.2717, dx: -80, dy: 55 },
  ag: { lon: 10.8978, lat: 48.3705, dx: -45, dy: -95 }, // exact place unknown → the pin leans off the Augsburg sun
  is: { lon: 11.3667, lat: 48.2567, dx: 0, dy: -85 },
  th: { lon: 11.5755, lat: 48.1374, dx: 60, dy: 40 },
  mu: { lon: 10.5111, lat: 49.3467, dx: 0, dy: 0 },
};
const TODO_SPECS = [
  ['Komponenten', '[[TODO: Q15]]'],
  ['Leistung', '[[TODO]] kWp'],
  ['Speicher', '[[TODO]] kWh'],
  ['Montage', '[[TODO: Monat/Jahr]]'],
];

export const PROJECTS = T.map((t, i) => {
  const geo = GEO[t.id];
  const [x, y] = geo ? project(geo.lon, geo.lat) : [];
  return { ...t, n: i + 1, slug: SLUG[t.id], href: `/project/${SLUG[t.id]}/`, geo, x, y,
    who: t.name === 'Kunde' ? 'Kunde aus Augsburg' : t.name, specs: TODO_SPECS };
});
const ON_MAP = PROJECTS.filter((p) => p.geo);

const media = (id, label, ratio = '3 / 2') =>
  `<div class="media-ph is-proto" data-media="${id} · ${ratio.replaceAll(' ', '')}" style="--ratio: ${ratio}" role="img" aria-label="${label} (Platzhalter)">${icon('map-pin')}</div>`;
const videoBox = (p, ratio = '4 / 5') => `<div class="video" style="--ratio: ${ratio}">
            <a href="${ytUrl(p)}" data-yt="${p.yt}" data-ratio="${p.wide ? '16:9' : '9:16'}" data-title="Kundenvideo: ${p.who}, ${p.ort}">
              <img src="${ratio === '16 / 9' ? poster(p).replace('.webp', '-wide.webp') : poster(p)}" width="${ratio === '16 / 9' ? 1280 : 800}" height="${ratio === '16 / 9' ? 720 : 1000}" alt="${alt(p)}" loading="lazy" decoding="async">
              <span class="video__play"><span class="icon-btn icon-btn--accent">${icon('play')}</span>Video ansehen<span class="visually-hidden">: ${p.who}, ${p.ort}</span></span>
            </a>
          </div>`;
const ytNote = '<p class="video__note">Beim Abspielen wird das Video von YouTube geladen. <a class="link" href="/datenschutzerklarung/">Datenschutz</a></p>';
const specBadges = (p) => `<ul class="badges"><li class="badge">${p.specs[0][1]}</li><li class="badge">${p.specs[1][1]}</li></ul>`;
const specList = (p) => `<dl class="proj-specs">
            <div><dt>Ort</dt><dd>${p.ort}</dd></div>
            ${p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n            ')}
          </dl>`;

// ---------- the map: dot map + Augsburg sun (decorative) + one „+" pin per project; card per pin (switcher) ----------
const leaders = ON_MAP.filter((p) => p.geo.dx || p.geo.dy).map((p) => `
                <path class="lead" d="M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${(p.x + p.geo.dx).toFixed(1)} ${(p.y + p.geo.dy).toFixed(1)}"/><circle class="spot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5"/>`).join('');
const projectMap = (k = '') => `<div class="region-map proj-map">
          <div class="region-map__stage" style="--mw:${MW};--mh:${MH};--hqx:${pct(hx, MW)};--hqy:${pct(hy, MH)}">
            ${mapSvg(leaders).replace('class="rg-map__dots"', 'class="region-map__dots"')}
            <span class="region-map__state" style="left:20%;top:90%" aria-hidden="true">Baden-Württemberg</span>
            <span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
            <span class="region-map__hq" style="left:${pct(hx, MW)};top:${pct(hy, MH)}" role="img" aria-label="Unser Standort: Augsburg"><span class="region-map__label" aria-hidden="true">Augsburg</span></span>
            ${ON_MAP.map((p) => `<button class="region-map__pin icon-btn icon-btn--accent icon-btn--s" type="button" data-switch="${p.id}${k}" style="left:${pct(p.x + p.geo.dx, MW)};top:${pct(p.y + p.geo.dy, MH)}" aria-label="Projekt in ${p.ort}">${icon('plus')}</button>`).join('\n            ')}
          </div>
          ${ON_MAP.map((p) => `<div class="region-card" data-panel="${p.id}${k}">
            <img src="${poster(p)}" width="800" height="1000" alt="${alt(p)}" loading="lazy" decoding="async">
            <span class="region-card__meta">Projekt in ${p.ort}</span>
            <p class="region-card__quote">„${firstSentence(p.q)}“</p>
            <p class="region-card__name">${p.who}</p>
            <a class="link-arrow" href="${p.href}">Projekt ansehen<span class="visually-hidden">: ${p.ort}</span> ${icon('arrow-right')}</a>
          </div>`).join('\n          ')}
        </div>`;

// ---------- list top: breadcrumb, h1 (live: „Projekte" + its lead), proof line, the map (= the page's wow) ----------
const listIntro = (k = '') => `<div class="region__text proj-top__text">
          <nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="/projects/" aria-current="page">Projekte</a></li></ol>
          </nav>
          <p class="eyebrow">Projekte</p>
          <h1 class="proj-top__title" id="hero-title${k}">Projekte</h1>
          <p class="proj-top__lead">Lesen Sie, was unsere Kunden über ihre Erfahrungen mit Nobil Solar sagen.</p>
          <ul class="proj-top__facts">
            <li><span class="rating">${stars}<b>4,9</b></span> Bewertung bei Google</li>
          </ul>
          <p class="proj-top__hint">${icon('plus')}<span>Wählen Sie einen Ort auf der Karte.</span></p>
        </div>`;

const topLight = (k = '') => `<section class="proj-top" aria-labelledby="hero-title${k}">
      <div class="container split split--text-media region" data-module="switcher">
        ${listIntro(k)}
        ${projectMap(k)}
      </div>
    </section>`;

// B „Dunkel": the same composition on a graphite band — the pins glow (bold-contrast variant, DESIGN §0.8)
const topDark = (k = '') => `<section class="proj-top proj-top--dark section--dark" aria-labelledby="hero-title${k}">
      <div class="container split split--text-media region" data-module="switcher">
        ${listIntro(k)}
        ${projectMap(k)}
      </div>
    </section>`;

// ---------- list body „Raster": all projects as spec cards (Enpal D), poster 4:5 until project photos exist ----------
const listGrid = (k = '') => `<section class="section" id="alle-projekte${k}" aria-labelledby="alle-title${k}">
      <div class="container">
        <div class="section-head section-head--split">
          <h2 id="alle-title${k}">Alle Projekte</h2>
          <p>${PROJECTS.length} Kundenprojekte mit Video – jedes mit Steckbrief und Kundenstimme.</p>
        </div>
        <ul class="cards proj-grid">
          ${PROJECTS.map((p) => `<li class="card card--project">
            <div class="card__media" style="--ratio: 4 / 5"><img src="${poster(p)}" width="800" height="1000" alt="${alt(p)}" loading="lazy" decoding="async"><span class="proj-grid__play" aria-hidden="true">${icon('play')}</span></div>
            <span class="card__meta">${p.ort}</span>
            <h3><a class="card__link" href="${p.href}">${p.who}</a></h3>
            ${specBadges(p)}
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>`;

// ---------- list body „Reihen": one row per project — video, quote, specs, link (free composition, plays in place) ----------
const listRows = (k = '') => `<section class="section" id="alle-projekte${k}" aria-labelledby="alle-title${k}" data-module="ytfacade">
      <div class="container">
        <div class="section-head section-head--split">
          <h2 id="alle-title${k}">Alle Projekte</h2>
          ${ytNote}
        </div>
        <ol class="proj-rows">
          ${PROJECTS.map((p) => `<li class="proj-row">
            ${videoBox(p)}
            <div class="proj-row__body">
              <span class="story__count" aria-hidden="true">${pad(p.n)} <span>/ ${pad(PROJECTS.length)}</span></span>
              <h3 class="proj-row__title"><a class="link" href="${p.href}">Projekt in ${p.ort}</a></h3>
              <blockquote class="story__quote story__quote--long proj-quote"><p>„${p.q}“</p><footer><strong>${p.who}</strong></footer></blockquote>
              ${specList(p)}
              <a class="link-arrow" href="${p.href}">Projekt ansehen<span class="visually-hidden">: ${p.ort}</span> ${icon('arrow-right')}</a>
            </div>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>`;

// ---------- closing (both pages, once per page): live /projects/ text + the shared contact panel (phone, WhatsApp, form) ----------
const closingOld = (title = 'Ihr Projekt als Nächstes?') => `<section class="section section--end" id="anfrage" aria-labelledby="anfrage-title">
      <div class="container split split--list-aside about-contact">
        <div class="about-contact__text">
          <h2 id="anfrage-title">${title}</h2>
          <p>Hinterlassen Sie Ihre Telefonnummer für eine kostenlose Beratung – wir werden uns in Kürze mit Ihnen in Verbindung setzen.</p>
        </div>
        ${contactPanel({ title: 'Kostenlose Beratung', text: 'Wir melden uns schnell bei Ihnen.' })}
      </div>
    </section>`;
// ✓ user 2026-11-19: B „Kontakt links“ (shared requestBlock); the old block stays on projects-kombi as A „Bisher“
const closing = (title = 'Ihr Projekt als Nächstes?') => requestBlock({ title, text: 'Hinterlassen Sie Ihre Telefonnummer für eine kostenlose Beratung – wir werden uns in Kürze mit Ihnen in Verbindung setzen.', cardTitle: 'Rückruf anfordern' }); // card title NEU – bitte prüfen

// ---------- closing variants (user 2026-11-19: „nu-mi place cum arată“ — the left half was a title and one line beside a tall
// panel). B/C: the contact ways move left (big, tappable), the right card holds only the form. D: one centred compact column.
// Same texts and contact data as the current block; the form is the shared contactForm. Variants live on projects-kombi.
const WAYS = [['Telefon', '0821 0000000', 'tel:+498210000000', 'phone'], ['WhatsApp', '0160 0000000', 'https://wa.me/491600000000', 'whatsapp'], ['E-Mail', 'info@example.com', 'mailto:info@example.com', 'mail']];
const ways = (cls) => `<ul class="${cls}">
            ${WAYS.map(([l, v, h, i]) => `<li><a href="${h}"${h.startsWith('http') ? ' rel="noopener"' : ''}>${icon(i)}<span><small>${l}</small>${v}</span></a></li>`).join('\n            ')}
          </ul>`;
const LEAD = 'Hinterlassen Sie Ihre Telefonnummer für eine kostenlose Beratung – wir werden uns in Kürze mit Ihnen in Verbindung setzen.';
const sfx = (html, k) => (k ? html.replace(/\b(id|for|aria-labelledby|aria-controls)="([^"]+)"/g, `$1="$2${k}"`) : html);
const closingSplit = (dark) => (title = 'Ihr Projekt als Nächstes?', k = '') => sfx(`<section class="section section--end closing${dark ? ' closing--dark section--dark' : ''}" id="anfrage" aria-labelledby="anfrage-title">
      <div class="container closing__grid">
        <div class="closing__intro">
          <h2 id="anfrage-title">${title}</h2>
          <p>${LEAD}</p>
          ${ways('closing__ways')}
          <p class="closing__hours">Mo–Sa, 07:30–18:00 Uhr</p>
        </div>
        <div class="closing__card contact-panel">
          <h3 class="closing__card-title">Rückruf anfordern</h3>
          ${contactForm()}
        </div>
      </div>
    </section>`, k);
const closingCenter = (title = 'Ihr Projekt als Nächstes?', k = '') => sfx(`<section class="section section--end closing closing--center" id="anfrage" aria-labelledby="anfrage-title">
      <div class="container closing__center">
        <h2 id="anfrage-title">${title}</h2>
        <p>${LEAD}</p>
        ${ways('closing__ways closing__ways--row')}
        <div class="closing__card closing__card--wide contact-panel">
          ${contactForm()}
        </div>
        <p class="closing__hours">Mo–Sa, 07:30–18:00 Uhr</p>
      </div>
    </section>`, k);
export const CLOSING = { current: (t, k = '') => sfx(closingOld(t), k), left: (t, k = '') => sfx(closing(t), k), dark: closingSplit(true), center: closingCenter };
export const CLOSING_LABELS = { current: 'A „Bisher“', left: 'B „Kontakt links“', dark: 'C „Grafit-Band“', center: 'D „Kompakt zentriert“' };

export const LIST_PAGE = {
  title: 'Projekte | Nobil Solar – Kundenprojekte in Bayern &amp; Baden-Württemberg',
  description: 'Lesen Sie, was unsere Kunden über ihre Erfahrungen mit Nobil Solar sagen: Kundenprojekte mit Video aus Bobingen, Augsburg, Bergkirchen, München und Lehrberg.', // NEU
};
export const LIST_TOP = { light: topLight, dark: topDark };
export const LIST_BODY = { grid: listGrid, rows: listRows };
export const listClosing = closing;

// ================= single project /project/<slug>/ =================
const crumbs = (p) => `<nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="/projects/">Projekte</a></li><li><a href="${p.href}" aria-current="page">${p.ort}</a></li></ol>
          </nav>`;
const whoFrom = (p) => (p.who.includes(p.ort) ? p.who : `${p.who} aus ${p.ort}`); // „Kunde aus Augsburg“ already names the town
const lead = (p) => `${whoFrom(p)} erzählt im Video, wie die Zusammenarbeit mit Nobil Solar verlaufen ist.`; // NEU
const gallery = (p) => `<ul class="proj-gallery" aria-label="Fotos vom Projekt">
          <li>${media(`P${p.n}-1`, `Dach mit Solaranlage in ${p.ort}`)}</li>
          <li>${media(`P${p.n}-2`, `Detail der Anlage in ${p.ort}`)}</li>
          <li>${media(`P${p.n}-3`, `Wechselrichter und Speicher in ${p.ort}`)}</li>
        </ul>`;
// little map in the spec sheet: where the project is, seen from Augsburg (no interaction)
const miniMap = (p) => (p.geo ? `<figure class="proj-mini">
            <div class="region-map__stage" style="--mw:${MW};--mh:${MH}">
              ${mapSvg(`<path class="lead" d="M${hx.toFixed(1)} ${hy.toFixed(1)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}"/><circle class="spot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="9"/>`).replace('class="rg-map__dots"', 'class="region-map__dots"')}
              <span class="region-map__hq" style="left:${pct(hx, MW)};top:${pct(hy, MH)}" aria-hidden="true"></span>
            </div>
            <figcaption>${p.ort === 'Augsburg' ? 'Augsburg – direkt bei uns vor Ort' : `${p.ort} – betreut von Augsburg aus`}</figcaption>
          </figure>` : '');
const more = (p, k = '') => {
  const others = PROJECTS.filter((o) => o.id !== p.id).slice(0, 3);
  return `<section class="section" aria-labelledby="mehr-title${k}">
      <div class="container">
        <div class="section-head section-head--split">
          <h2 id="mehr-title${k}">Weitere Projekte</h2>
          <a class="link-arrow" href="/projects/">Alle Projekte ${icon('arrow-right')}</a>
        </div>
        <ul class="cards">
          ${others.map((o) => `<li class="card card--project">
            <div class="card__media" style="--ratio: 4 / 5"><img src="${poster(o)}" width="800" height="1000" alt="${alt(o)}" loading="lazy" decoding="async"><span class="proj-grid__play" aria-hidden="true">${icon('play')}</span></div>
            <span class="card__meta">${o.ort}</span>
            <h3><a class="card__link" href="${o.href}">${o.who}</a></h3>
            ${specBadges(o)}
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>`;
};

// A „Video": head left + video right (the customer is the proof), then the spec sheet with the mini map, then photos
const singleVideo = (p, k = '') => `<section class="proj-head" aria-labelledby="hero-title${k}" data-module="ytfacade">
      <div class="container proj-head__grid">
        <div class="proj-head__text">
          ${crumbs(p)}
          <p class="eyebrow">Projekt · ${p.ort}</p>
          <h1 class="proj-head__title" id="hero-title${k}">Kundenprojekt in ${p.ort}</h1>
          <p class="proj-head__lead">${lead(p)}</p>
          <blockquote class="story__quote story__quote--long proj-quote"><p>„${p.q}“</p><footer><strong>${p.who}</strong><span>${p.ort}</span></footer></blockquote>
          <div class="proj-head__actions"><a class="btn" href="#anfrage">Kostenlose Beratung</a><span class="proj-head__call">oder anrufen: ${TEL}</span></div>
        </div>
        <div class="proj-head__media">
          ${videoBox(p, p.wide ? '16 / 9' : '4 / 5')}
          ${ytNote}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="steckbrief-title${k}">
      <div class="container split split--list-aside proj-sheet">
        <div class="proj-sheet__main">
          <h2 id="steckbrief-title${k}">Das Projekt</h2>
          <p class="proj-sheet__text">[[TODO: Projektbeschreibung – Ausgangslage, Lösung, Ergebnis (2–4 Sätze, Q15)]]</p>
          ${gallery(p)}
        </div>
        <aside class="proj-sheet__aside" aria-labelledby="daten-title${k}">
          <h3 class="eyebrow" id="daten-title${k}">Steckbrief</h3>
          ${specList(p)}
          ${miniMap(p)}
        </aside>
      </div>
    </section>`;

// B „Galerie": the first project photo wide on top (Enpal/EKD case study), text + specs, the video on a graphite band
const singleGallery = (p, k = '') => `<section class="proj-head proj-head--gallery" aria-labelledby="hero-title${k}">
      <div class="container">
        <div class="proj-head__text">
          ${crumbs(p)}
          <p class="eyebrow">Projekt · ${p.ort}</p>
          <h1 class="proj-head__title" id="hero-title${k}">Kundenprojekt in ${p.ort}</h1>
        </div>
        <div class="proj-head__wide">${media(`P${p.n}-1`, `Dach mit Solaranlage in ${p.ort}`, '16 / 9')}</div>
        <div class="split split--list-aside proj-sheet proj-sheet--top">
          <div class="proj-sheet__main">
            <p class="proj-head__lead">${lead(p)}</p>
            <p class="proj-sheet__text">[[TODO: Projektbeschreibung – Ausgangslage, Lösung, Ergebnis (2–4 Sätze, Q15)]]</p>
            <ul class="proj-gallery proj-gallery--two" aria-label="Weitere Fotos vom Projekt">
              <li>${media(`P${p.n}-2`, `Detail der Anlage in ${p.ort}`)}</li>
              <li>${media(`P${p.n}-3`, `Wechselrichter und Speicher in ${p.ort}`)}</li>
            </ul>
          </div>
          <aside class="proj-sheet__aside" aria-labelledby="daten-title${k}">
            <h2 class="eyebrow" id="daten-title${k}">Steckbrief</h2>
            ${specList(p)}
            ${miniMap(p)}
          </aside>
        </div>
      </div>
    </section>

    <section class="section section--dark" aria-labelledby="stimme-title${k}" data-module="ytfacade">
      <div class="container proj-voice">
        ${videoBox(p, p.wide ? '16 / 9' : '4 / 5')}
        <div class="proj-voice__text">
          <h2 class="eyebrow" id="stimme-title${k}">Kundenstimme</h2>
          <blockquote class="story__quote story__quote--long proj-quote"><p>„${p.q}“</p><footer><strong>${p.who}</strong><span>${p.ort}</span></footer></blockquote>
          ${ytNote}
          <a class="btn" href="#anfrage">Kostenlose Beratung</a>
        </div>
      </div>
    </section>`;

export const SINGLE = { video: singleVideo, gallery: singleGallery };
export const singleMore = more;
export const singleClosing = () => closing('Sie planen ein ähnliches Projekt?'); // NEU
export const singlePage = (p) => ({
  title: `Kundenprojekt in ${p.ort} | Nobil Solar`, // NEU
  description: `${whoFrom(p)} über die Zusammenarbeit mit Nobil Solar – Kundenvideo und Steckbrief des Projekts.`, // NEU
});
