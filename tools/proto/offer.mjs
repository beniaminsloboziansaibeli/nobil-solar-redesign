// Offer page „In 7 Tagen zur fertigen Solaranlage" (/solaranlage-in-7-tagen/, branch offer-7-tage, DRAFT 2026-11-27).
// Source of truth: SEO/assets/flyer-7-tage.pdf (= docs/flyer/Nobil-Flyer-7-Tage-A4-3mm-Beschnitt.pdf). Only flyer claims; everything the
// flyer does not say comes from the user's answers in chat (2026-11-27) or is left out — no [[TODO]] may go live.
// Every place that says „7 Tage" carries the footnote mark and the footnote is on screen in the hero (no click needed).
// All new copy: NEU – bitte prüfen. Expiry on 2027-01-01: SEO/execution/BACKLOG.md (B-01).
import { faqSection, icon, requestBlock } from './home.mjs';

const pic = (name, w, h, alt) => `<picture><source srcset="/assets/images/${name}.avif" type="image/avif"><img src="/assets/images/${name}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></picture>`;

export const OFFER = {
  slug: 'solaranlage-in-7-tagen',
  url: '/solaranlage-in-7-tagen/',
  until: '2026-12-31', // = PROMO.until; after this day the page switches to the „expired" state (BACKLOG B-01)
  // snippet + previews (SEO/campaigns/offer-7-tage/DRAFTS.md §3–4)
  title: 'In 7 Tagen zur fertigen Solaranlage | Nobil Solar Augsburg',
  description: 'PV, Speicher und Notstrom als Komplettpaket – noch vor Jahresende. 7 Tage: Richtwert ab Vertragsabschluss, je nach Material und Gegebenheiten vor Ort.',
  ogTitle: 'In 7 Tagen zur fertigen Solaranlage* – noch vor Jahresende',
  ogDescription: 'Photovoltaik, Speicher und Notstrom als Komplettpaket vom Meisterbetrieb aus Augsburg. *Richtwert ab Vertragsabschluss – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort.',
  ogImage: '/assets/images/og/nobil-7-tage-share.jpg',
  note: 'Richtwert ab Vertragsabschluss – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort.',
};

const STAR = '<sup class="offer-mark"><a href="#hinweis-7-tage" aria-label="Hinweis zu 7 Tagen">*</a></sup>';

// ---------- 1. Hero: the flyer headline as H1 (= the title's message), footnote directly under the lead ----------
const hero = `<section class="svc-hero offer-hero" aria-labelledby="hero-title">
      <div class="container">
        <nav class="breadcrumb" aria-label="Brotkrümelnavigation">
          <ol><li><a href="/">Startseite</a></li><li><a href="${OFFER.url}" aria-current="page">In 7 Tagen zur Solaranlage</a></li></ol>
        </nav>
        <p class="eyebrow">Noch vor Jahresende · Photovoltaik · Speicher · Notstrom</p>
        <h1 class="svc-hero__title" id="hero-title">In 7 Tagen zur fertigen Solaranlage${STAR}</h1>
        <p class="svc-hero__lead">Solaranlage, Speicher und Notstrom als Komplettpaket – wir kümmern uns um alles, Sie genießen Ihren eigenen Strom.</p>
        <p class="offer-note" id="hinweis-7-tage">* ${OFFER.note}</p>
        <div class="svc-hero__actions">
          <a class="btn" href="/quiz/?utm_source=website&amp;utm_campaign=7-tage">Systemberechnung starten${icon('arrow-right')}</a>
          <span class="svc-hero__call">oder anrufen: <a class="link" href="tel:+498210000000">0821 0000000</a> · <a class="link" href="https://wa.me/491600000000" rel="noopener">WhatsApp 0160 0000000</a></span>
        </div>
        <ul class="offer-trust" aria-label="Darauf können Sie sich verlassen">
          <li>${icon('star')}<strong>4,9</strong> bei Google</li>
          <li><strong>Meisterbetrieb</strong> aus Augsburg</li>
          <li><strong>Garantien 10–25 J.</strong> je nach Produkt</li>
          <li>Bayern und Baden-Württemberg</li>
        </ul>
      </div>
    </section>`;

// ---------- 2. The 7 days: only day 1 and day 7 are on the flyer; days 2–6 wait for the owners (docs/FLYER-7-TAGE.md Q2) ----------
// User 2026-11-27: no day-by-day plan — Tag 1 → Tag 7 only. 7 = calendar days until the equipment is completely installed (NEU – bitte prüfen).
const DAYS = [
  ['Tag 1', 'Vertrag', 'Sie unterschreiben – ab hier zählen die 7 Tage.'],
  ['Tag 7', 'Fertig installiert', 'Ihre Anlage ist komplett installiert – 7 Kalendertage nach Vertragsabschluss.'],
];
const days = `<section class="section" id="ablauf" aria-labelledby="ablauf-title">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Ablauf</p>
          <h2 id="ablauf-title">Vom Vertrag zur fertigen Anlage – Tag für Tag${STAR}</h2>
        </div>
        <ol class="offer-days">
          ${DAYS.map(([d, t, x], i) => `<li class="offer-days__item${i === DAYS.length - 1 ? ' is-last' : ''}" style="--i: ${i + 1}"><span class="offer-days__day">${d}</span>${t ? `<h3>${t}</h3>` : ''}<p>${x}</p></li>`).join('\n          ')}
        </ol>
        <p class="offer-note">* ${OFFER.note}</p>
      </div>
    </section>`;

// ---------- 3. Package: exactly the flyer's four products + K2, each with the flyer's claim („Angaben laut Hersteller, Stand 11/2026") ----------
const PACKAGE = [
  ['products/aiko-neostar-3s54', 330, 450, 'Solarmodul AIKO Neostar 3S+54', 'AIKO Neostar 3S+54', 'Viel Solarstrom auf wenig Dachfläche – auch bei Teilverschattung', 'AIKO Solarmodule · bis 24,5 % Wirkungsgrad'],
  ['products/fronius-reserva-tight', 590, 1035, 'Fronius Reserva Batteriespeicher', 'Fronius Reserva', 'Solarstrom auch abends nutzen – Speicher inklusive', 'Fronius Reserva · 10 Jahre Garantie'],
  ['products/fronius-gen24-tight', 600, 622, 'Fronius Hybrid-Wechselrichter GEN24 Plus', 'Fronius GEN24 Plus', 'Ihr Haus bleibt bei einem Stromausfall versorgt', 'Fronius GEN24 Plus · Backup Controller & Switch'],
  ['products/fronius-backup-controller', 1200, 1200, 'Fronius Backup Controller und Switch', 'Fronius Backup Controller & Switch', 'Ihr Haus bleibt bei einem Stromausfall versorgt', 'Fronius GEN24 Plus · Backup Controller & Switch'],
];
const pack = `<section class="section section--tint" id="paket" aria-labelledby="paket-title">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Im Paket enthalten</p>
          <h2 id="paket-title">Photovoltaik, Speicher und Notstrom – aus einer Hand</h2>
        </div>
        <ul class="offer-pack">
          ${PACKAGE.map(([img, w, h, alt, name, claim, proof]) => `<li class="offer-pack__item">
            <div class="offer-pack__img">${pic(img, w, h, alt)}</div>
            <h3>${name}</h3>
            <p>${icon('check')}${claim}</p>
            <p class="offer-pack__proof">${proof}</p>
          </li>`).join('\n          ')}
          <li class="offer-pack__item offer-pack__item--service">
            <h3>Planung, Montage und Anmeldung</h3>
            <p>${icon('check')}Planung, Montage und Anmeldung beim Netzbetreiber aus einer Hand</p>
            <p class="offer-pack__proof">Ihr Meisterbetrieb aus Augsburg · Montagesystem K2 Systems</p>
          </li>
        </ul>
        <p class="offer-note">Angaben laut Hersteller, Stand 11/2026. Anlagengröße (kWp) und Speicherkapazität (kWh) planen wir für Ihr Haus.</p>
      </div>
    </section>`;

// ---------- 4. Who it fits (NEU – derived from the package scope, ✓ user 2026-11-27; „passt nicht“ left out: no answer) ----------
const fit = `<section class="section" id="fuer-wen" aria-labelledby="fuer-wen-title">
      <div class="container">
        <div class="section-head"><h2 id="fuer-wen-title">Für wen das Paket passt</h2></div>
        <div class="offer-fit">
          <div class="offer-fit__col">
            <h3>Passt, wenn Sie …</h3>
            <ul>
              <li>${icon('check')}Ihre Solaranlage noch vor Jahresende fertig haben möchten</li>
              <li>${icon('check')}Solarstrom auch abends nutzen wollen – mit Speicher</li>
              <li>${icon('check')}bei einem Stromausfall weiter versorgt sein möchten</li>
              <li>${icon('check')}wenig Dachfläche oder Teilverschattung haben</li>
              <li>${icon('check')}in Bayern oder Baden-Württemberg wohnen</li>
            </ul>
          </div>
        </div>
      </div>
    </section>`;

// ---------- 5. Proof: left out — no real 7-day project / own photos yet (user 2026-11-27). No stock, no AI. ----------

// ---------- 6. FAQ: real buyer questions; answers only from the flyer, the rest marked for the owners ----------
const FAQ = [
  { q: 'Gelten die 7 Tage immer?', a: 'Nein, 7 Tage sind ein Richtwert ab Vertragsabschluss – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort. Vor Vertragsabschluss nennen wir Ihnen einen konkreten Termin.' },
  { q: 'Was bedeutet „fertig“ nach 7 Tagen?', a: 'Innerhalb von 7 Kalendertagen ab Vertragsabschluss ist Ihre Anlage komplett installiert – Solarmodule, Speicher, Wechselrichter und Notstrom. Die 7 Tage sind ein Richtwert – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort.' },
  { q: 'Was passiert, wenn Material nicht verfügbar ist?', a: 'Dann verschiebt sich der Termin; die 7 Tage sind ein Richtwert, abhängig von der Materialverfügbarkeit.' },
  { q: 'Für welche Dachtypen eignet sich das Paket?', a: 'Für alle Dachtypen. Montiert wird mit dem Montagesystem von K2 Systems.' },
  { q: 'Wer meldet die Anlage beim Netzbetreiber an?', a: 'Wir: Planung, Montage und Anmeldung beim Netzbetreiber kommen aus einer Hand.' },
  { q: 'Welche Garantien bekomme ich?', a: 'Garantien von 10 bis 25 Jahren, je nach Produkt – zum Beispiel 10 Jahre Garantie auf den Speicher Fronius Reserva. Angaben laut Hersteller, Stand 11/2026.' },
  { q: 'Bleibt mein Haus bei einem Stromausfall wirklich versorgt?', a: 'Ja, das ganze Haus: Das Paket enthält den Fronius GEN24 Plus mit Backup Controller &amp; Switch – damit bleibt Ihr Haus bei einem Stromausfall versorgt.' },
  { q: 'Was kostet das Paket?', a: 'Das berechnen wir für Ihr Haus – kostenlos und unverbindlich über die <a class="link" href="/quiz/?utm_source=website&amp;utm_campaign=7-tage">Systemberechnung</a> oder am Telefon.' },
];
const faq = faqSection({ panel: false, items: FAQ, more: [['Photovoltaik', '/photovoltaik/'], ['Stromspeicher', '/stromspeicher/'], ['Notstrom', '/notstrom/']] });

// ---------- 7. Closing: phone, WhatsApp, Systemberechnung ----------
const closing = requestBlock({
  title: 'Jetzt Termin sichern – noch vor Jahresende',
  text: `Rufen Sie uns an, schreiben Sie per WhatsApp oder starten Sie die <a class="link" href="/quiz/?utm_source=website&amp;utm_campaign=7-tage">Systemberechnung</a> – kostenlos und unverbindlich.`,
});

export const OFFER_SECTIONS = { hero, days, pack, fit, faq, closing };

// ---------- Home: in-flow strip right under the hero (not an overlay), links to the offer page ----------
export const offerStrip = `<aside class="offer-strip" aria-label="Aktion">
      <div class="container offer-strip__inner">
        <p class="offer-strip__text"><span class="eyebrow">Noch vor Jahresende</span> <strong>In 7 Tagen zur fertigen Solaranlage*</strong> <span class="offer-strip__sub">Photovoltaik · Speicher · Notstrom</span></p>
        <a class="link-arrow" href="${OFFER.url}">Zum Angebot ${icon('arrow-right')}</a>
        <p class="offer-strip__note">* ${OFFER.note}</p>
      </div>
    </aside>`;

// <head> extras for the prototype (WordPress: Yoast fields, see DRAFTS.md §4)
export const offerHead = (o = OFFER, path = o.url) => `  <link rel="canonical" href="https://nobil-solar.de${path}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="de_DE">
  <meta property="og:site_name" content="Nobil Solar">
  <meta property="og:url" content="https://nobil-solar.de${path}">
  <meta property="og:title" content="${o.ogTitle}">
  <meta property="og:description" content="${o.ogDescription}">
  <meta property="og:image" content="https://nobil-solar.de/wp-content/uploads/2026/12/nobil-7-tage-share.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="In 7 Tagen zur fertigen Solaranlage – Richtwert ab Vertragsabschluss">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${o.ogTitle}">
  <meta name="twitter:description" content="${o.ogDescription}">
  <meta name="twitter:image" content="https://nobil-solar.de/wp-content/uploads/2026/12/nobil-7-tage-share.jpg">
`;
