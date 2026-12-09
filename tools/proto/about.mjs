// Über uns (task 3.3) — copy from docs/content/uber-uns.md (live page) cleaned of the template claims (Schweiz, Zürich,
// 4 000+, timeline — OPEN-QUESTIONS Q8/Q9, user 2026-10-12: Home numbers, region Bayern + BW, Nobil.Pro is real).
// No major wow on this page (DESIGN §7c). User 2026-11-12: no people/photos for now — hero shows the region map, the team
// section is left out of the page (kept here + in WordPress as a hidden section, switched on from the admin when ready).
// Variants kept: team A „Reihe" / B „Bühne" (uber-uns-kombi.html).
import { hx, hy, mapSvg, MH, MW, pct, S, steps } from './home-data.mjs';
import { ablaufSection, contactPanel, HOME, icon, pic, requestBlock, TEL } from './home.mjs';

const media = (id, alt, ratio = '4 / 5') =>
  `<div class="media-ph is-proto" data-media="${id} · ${ratio.replaceAll(' ', '')}" style="--ratio: ${ratio}" role="img" aria-label="${alt} (Platzhalter)">${icon('map-pin')}</div>`;

const ABOUT = {
  title: 'Über uns | Nobil Solar – Ihr Spezialist für Solartechnik &amp; Energiesysteme',
  // live description without the old phone number
  description: 'Erfahren Sie mehr über uns: Fachkompetenz in Photovoltaik, Wärmepumpe und Energiespeicher. Planung, Installation und Service aus einer Hand – zuverlässig und erfahren.',
  facts: [
    { pre: 'bis zu', num: '80', unit: ' %', label: 'weniger Stromkosten' },
    { num: '10–25', unit: ' J.', label: 'Garantie – je nach Produkt und Hersteller' }, // was „15+ Fachberater" (people, user 2026-11-12)
    { num: '4,9', star: true, label: 'Bewertung bei Google' },
  ],
  // roles: OPEN-QUESTIONS Q4 (user 2026-10-12: TODO for now). Texts from the live team slider.
  // Naming rule (AUDIT 6.7): „Nobil Solar“ in copy; „Nobil GmbH“ only in Impressum, footer address, Kontakt address.
  team: [
    { id: 'andrei', name: 'Alex Beispiel', role: '[[TODO: Rolle]]', img: 'team/team-1',
      text: 'Bei Nobil Solar koordinieren wir Photovoltaik-Komponenten, Wärmepumpen und Klimaanlagen und garantieren eine schnelle sowie sichere Lieferung an unsere Kunden.' }, // „über 4.000" dropped (Q8)
    { id: 'jonas', name: 'Jonas Beispiel', role: '[[TODO: Rolle]]', img: 'team/team-2', quote: true,
      text: 'Ich überprüfe jede ausgeführte Arbeit persönlich, um sicherzustellen, dass sie höchsten Qualitätsstandards entspricht.' },
    { id: 'meister', name: 'Erika Musterfrau', role: 'Elektromeister', media: 'A3', // no photo yet (live shows a grey silhouette)
      text: 'Als Elektromeister mit 16 Jahren Erfahrung leite ich gemeinsam mit dem Team von Nobil Solar die fachgerechte Installation von Photovoltaikanlagen und Wärmepumpen nach höchsten Qualitätsstandards.' },
  ],
  badges: [
    ['trust/hwk-schwaben', 420, 197, 'Handwerkskammer für Schwaben'],
    ['trust/swisswatt-gold-partner', 436, 141, 'SwissWatt One AG – Gold Partner'],
    ['trust/lfu-bayern', 602, 120, 'Bayerisches Landesamt für Umwelt'], // owner 2026-10-25: authorised to show it (proof kept by Nobil)
  ],
  // [file, width, height, name] — rasters as AVIF/WebP, vectors as SVG (aiko, e3dc, bauer-solar are white → .logos__img--light)
  partners: [
    ['viessmann', 366, 80, 'Viessmann'], ['bosch.svg', 433, 97, 'Bosch'], ['byd', 479, 480, 'BYD', 1.5], ['fronius', 800, 228, 'Fronius'],
    ['sungrow', 366, 80, 'Sungrow'], ['solax', 294, 80, 'SolaX Power'], ['buderus', 480, 480, 'Buderus', 2.2], ['daikin.svg', 298, 63, 'Daikin'],
    ['aiko.svg', 137, 36, 'Aiko'], ['e3dc.svg', 107, 62, 'E3/DC'], ['heckert-solar.svg', 756, 166, 'Heckert Solar'], ['k2-systems', 144, 144, 'K2 Systems'],
    ['ecoflow', 438, 48, 'EcoFlow'], ['smartfox', 290, 50, 'SMARTFOX'], ['bauer-solar.svg', 298, 122, 'Bauer Solar'], ['dvi', 480, 376, 'DVI Wärmepumpen'],
    ['midea', 572, 230, 'Midea'],
  ],
};
const LIGHT_LOGOS = ['aiko.svg', 'e3dc.svg', 'bauer-solar.svg'];

// ---------- Hero: like the service hero A „Hell" (solid header, no film) — the region map on the right (was team photo A1) ----------
// Static map (no pins, no wow): Bayern + Baden-Württemberg as dots, Augsburg as the sun. Same markup as the city pages' map.
export const heroMap = `<div class="region-map about-hero__map">
            <div class="region-map__stage" style="--mw:${MW};--mh:${MH};--hqx:${pct(hx, MW)};--hqy:${pct(hy, MH)}">
              ${mapSvg().replace('class="rg-map__dots"', 'class="region-map__dots"')}
              <span class="region-map__state" style="left:20%;top:90%" aria-hidden="true">Baden-Württemberg</span>
              <span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
              <span class="region-map__hq" style="left:${pct(hx, MW)};top:${pct(hy, MH)}" role="img" aria-label="Unser Standort: Augsburg – tätig in Bayern und Baden-Württemberg"><span class="region-map__label" aria-hidden="true">Augsburg</span></span>
            </div>
          </div>`;
// H1 „Solar, Speicher und Wärme – aus Augsburg.“ = NEU – bitte prüfen (user chose variant A, 2026-10-26; live: „Wir gestalten gemeinsam die Zukunft der intelligenten Energie.“). Lead: „aus Augsburg“ dropped (now in the H1).
const fact = (f) => `<li class="svc-facts__item">
            <span class="svc-facts__num">${f.pre ? `<small>${f.pre} </small>` : ''}${f.num}${f.unit ? `<small>${f.unit}</small>` : ''}${f.star ? `<span class="rating__stars" aria-hidden="true">${icon('star')}</span>` : ''}</span>
            <span class="svc-facts__label">${f.label}</span>
          </li>`;
const hero = `<section class="svc-hero about-hero" aria-labelledby="hero-title">
      <div class="container">
        <div class="svc-hero__grid">
          <div class="svc-hero__text">
          <nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="/uber-uns/" aria-current="page">Über uns</a></li></ol>
          </nav>
          <p class="eyebrow">Über uns</p>
          <h1 class="svc-hero__title about-hero__title" id="hero-title">Solar, Speicher und Wärme – aus Augsburg.</h1>
          <p class="svc-hero__lead">Wir sind Nobil Solar – Ihr vertrauensvoller Partner für intelligente und nachhaltige Energielösungen. SHK &amp; Elektrotechnik – für Sie im Einsatz in Bayern und Baden-Württemberg.</p>
          <div class="svc-hero__actions"><a class="btn" href="#kontakt">Kontakt aufnehmen</a><span class="svc-hero__call">oder anrufen: ${TEL}</span></div>
          </div>
          <div class="svc-hero__media">${heroMap}</div>
        </div>
        <ul class="svc-facts">
          ${ABOUT.facts.map(fact).join('\n          ')}
        </ul>
      </div>
    </section>`;

// ---------- Unser Ziel: the statement big, the two live paragraphs, the six services as quiet link rows ----------
const ziel = `<section class="section" id="ziel" aria-labelledby="ziel-title">
      <div class="container split split--list-aside about-ziel">
        <div class="about-ziel__text">
          <h2 id="ziel-title">Unser Ziel ist klar</h2>
          <p class="about-ziel__statement">Saubere Energie für jedes Zuhause und jedes Unternehmen – sicher, effizient und unabhängig.</p>
          <p>Mit unseren Teams in Bayern und Baden-Württemberg bieten wir ganzheitliche Energiesysteme aus einer Hand: Photovoltaikanlagen, Stromspeicher, Wärmepumpen und Wallbox-Ladestationen, alles vernetzt durch unser intelligentes System Nobil.Pro.</p>
          <p>Ihre Investition in sichere Energie soll sich jeden Tag auszahlen. Deshalb arbeiten wir ausschließlich mit modernster Technologie und zertifizierten Premium-Komponenten: Glas-Glas-Solarmodule mit über 23 % Wirkungsgrad und höchster Brandsicherheit, langlebige LFP-Stromspeicher, effiziente Wärmepumpen und Wallbox-Ladestationen. Gesteuert wird alles durch Nobil.Pro – das Energiemanagementsystem, das Ihre Geräte intelligent vernetzt, den Verbrauch an die Marktpreise anpasst und Ihre Energiekosten dauerhaft senkt.</p>
        </div>
        <nav class="about-ziel__links" aria-labelledby="loesungen-title">
          <h3 class="eyebrow" id="loesungen-title">Nobil Solar Lösungen</h3>
          <ul class="link-rows">
            ${S.map((s) => `<li><a class="link-row" href="${s.href}"><span><span class="link-row__title">${s.name}</span><span class="link-row__meta">${s.num ? `${s.pre ? `${s.pre} ` : ''}${s.num} % ${s.label}` : s.label}</span></span>${icon('arrow-right')}</a></li>`).join('\n            ')}
          </ul>
        </nav>
      </div>
    </section>`;

// ---------- Unser Team ----------
const portrait = (p) => p.img
  ? pic(p.img, 853, 1280, `Porträt ${p.name}`)
  : media(p.media, `Porträt ${p.name}`);
const words = (p) => (p.quote ? `<blockquote class="team__quote"><p>„${p.text}“</p></blockquote>` : `<p class="team__text">${p.text}</p>`);
const teamHead = (key) => `<div class="section-head">
          <h2 id="team-title${key}">Unser Team</h2>
          <p>Persönlich für Sie da – von der ersten Beratung bis zur fertigen Anlage.</p>
        </div>`;

// A „Reihe": three portraits side by side (phones: portrait left, words right) — calm, everyone equal (EKD/enpal)
const teamRow = (key = '') => `<section class="section" id="team${key}" aria-labelledby="team-title${key}">
      <div class="container">
        ${teamHead(key)}
        <ul class="team-row">
          ${ABOUT.team.map((p) => `<li class="team-row__item">
            <figure class="team-row__img" data-reveal="photo">${portrait(p)}</figure>
            <div class="team-row__body">
              <h3 class="team__name">${p.name}</h3>
              <p class="team__role">${p.role}</p>
              ${words(p)}
            </div>
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>`;

// B „Bühne": names as a list (click), one large portrait + words beside it. No JS → all three stacked (switcher).
const teamStage = (key = '') => `<section class="section" id="team${key}" aria-labelledby="team-title${key}">
      <div class="container">
        ${teamHead(key)}
        <div class="team-stage" data-module="switcher">
          <ul class="team-stage__names" aria-label="Teammitglied wählen">
            ${ABOUT.team.map((p) => `<li><button class="team-stage__name" type="button" data-switch="${p.id}${key}" aria-pressed="false"><span>${p.name}</span><small>${p.role}</small></button></li>`).join('\n            ')}
          </ul>
          ${ABOUT.team.map((p) => `<article class="team-stage__panel" data-panel="${p.id}${key}" aria-labelledby="tm-${p.id}${key}">
            <figure class="team-stage__img">${portrait(p)}</figure>
            <div class="team-stage__body">
              <h3 class="team__name" id="tm-${p.id}${key}">${p.name}</h3>
              <p class="team__role">${p.role}</p>
              ${words(p).replace('team__quote', 'team__quote team__quote--l')}
            </div>
          </article>`).join('\n          ')}
        </div>
      </div>
    </section>`;

// ---------- So arbeiten wir: the Home steps; title = the former team intro (Q22). No inline quiz here → button to /quiz/ ----------
const ablauf = ablaufSection({
  title: 'Persönlich für Sie da – von der ersten Beratung bis zur fertigen Anlage',
  first: { title: 'Was interessiert Sie?', text: steps[0].text, tag: steps[0].tag, action: 'Systemberechnung starten' },
  quiz: '/quiz/',
});

// ---------- Qualität & Partner: live text (ESG sentence left out — unverified), badges with neutral captions, logo wall ----------
// raster logos set white on a dark shape (Buderus square, K2 disc): inverted to dark-on-light, cropped to the wordmark by the zoom
const NEGATIVE_LOGOS = ['buderus', 'k2-systems'];
const logo = ([file, w, h, name, zoom]) => { // zoom: square sources with wide white margins
  const light = LIGHT_LOGOS.includes(file) ? ' logos__img--light' : '';
  const img = file.endsWith('.svg')
    ? `<img class="logos__img${light}" src="/assets/images/partners/${file}" width="${w}" height="${h}" alt="${name}" loading="lazy" decoding="async">`
    : pic(`partners/${file}`, w, h, name).replace('<img ', `<img class="logos__img${w / h < 1.6 ? ' logos__img--square' : ''}${NEGATIVE_LOGOS.includes(file) ? ' logos__img--negative' : ''}" `);
  return `<li${zoom ? ` style="--logo-zoom: ${zoom}"` : ''}>${img}</li>`;
};
const qualitaet = `<section class="section" id="qualitaet" aria-labelledby="qualitaet-title">
      <div class="container">
        <div class="section-head section-head--split section-head--top">
          <h2 id="qualitaet-title">Qualität, Sicherheit und Nachhaltigkeit</h2>
          <p>Qualität, Sicherheit und Nachhaltigkeit stehen bei uns an erster Stelle. Wir arbeiten ausschließlich mit VDE-, TÜV- und IEC-zertifizierten Komponenten, prüfen und testen jedes System sorgfältig und übergeben es mit vollständiger Dokumentation. So entstehen Energiesysteme, die über Jahrzehnte effizient arbeiten, maximale Sicherheit bieten und die Umwelt schonen.</p>
        </div>
        <ul class="badges-row" aria-label="Mitgliedschaften und Auszeichnungen">
          ${ABOUT.badges.map(([f, w, h, alt]) => `<li>${pic(f, w, h, alt)}</li>`).join('\n          ')}
        </ul>
        <div class="partners">
          <h3 class="partners__title">Komponenten führender Hersteller</h3>
          <ul class="logos" aria-label="Unsere Partner">
            ${ABOUT.partners.map(logo).join('\n            ')}
          </ul>
        </div>
      </div>
    </section>`;

// ---------- Abschluss: live closing text + address left, the shared contact form right ----------
// Form title = the Kontakt one („Wir freuen uns auf Ihre Nachricht“, owner decision; AUDIT 6.9).
// ✓ user 2026-11-19: B „Kontakt links“ — the address (with the hours) under the contact ways
const kontakt = requestBlock({
  title: 'Intelligente Energie. Sichere Zukunft.',
  text: 'Ob Neubau, Sanierung oder Erweiterung bestehender Anlagen: Wir entwickeln eine Lösung, die zu Ihrem Objekt, Ihrem Verbrauch und Ihrem Budget passt. Hinterlassen Sie uns eine Nachricht – unsere Experten melden sich schnell bei Ihnen, analysieren Ihre Situation und zeigen Ihnen konkrete Einsparpotenziale auf.',
  cardTitle: 'Wir freuen uns auf Ihre Nachricht', hours: false,
  extra: `<address class="about-contact__address">
            <span class="about-contact__meta">Unser Standort</span>
            <strong>Nobil Solar · Augsburg</strong>
            Musterstraße 1, 86150 Augsburg<br>Mo–Sa 07:30–18:00 Uhr
            <a class="link-arrow" href="https://www.google.com/maps?cid=12254030924260489771" rel="noopener">Route planen ${icon('arrow-right')}</a>
          </address>`,
});

export { ABOUT }; // tools/proto/export-wp.mjs (WordPress import)
export const PARTNERS = ABOUT.partners; // shared with the service-page product variants
export { logo };
export const ABOUT_PAGE = { title: ABOUT.title, description: ABOUT.description };
/** Sections in page order; `team` picks the variant (a = „Reihe", b = „Bühne", '' = left out — current choice). */
export const aboutSections = ({ team = '' } = {}) => ({
  hero, ziel, ablauf, ...(team ? { team: team === 'b' ? teamStage() : teamRow() } : {}), qualitaet, kunden: HOME.kunden, kontakt,
});
export const TEAM_VARIANTS = { a: teamRow, b: teamStage };
