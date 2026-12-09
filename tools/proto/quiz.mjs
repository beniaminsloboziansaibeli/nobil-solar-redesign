// Quiz / Anfrage-Funnel /quiz/ (task 3.7) — all 5 steps of the live quiz (old theme parts/quize.php): 1 Interessen,
// 2 Objekt, 3 Dach & Energie (+ Dachfoto), 4 produktspezifische Angaben (only the blocks for the chosen services),
// 5 Kontakt. Steps 1–3 are the same markup as the inline quiz on Home / service pages (home.mjs quizSteps); coming from
// there, the answers are restored (sessionStorage) and the page opens at step 4.
// Wow „Ihr System entsteht" (A): the symbolic house of the service pages builds itself from the answers — every chosen
// service appears on the house, the energy flows light up, a live summary lists the answers.
// Variants: A „Haus" (form + sticky house) · B „Fokus" (one dark stage, one big question at a time, no house).
import { HOUSE2 } from './house2.mjs';
import { icon, QUIZ_UI, quizSteps, TEL } from './home.mjs';

const { choices, group, check, error } = QUIZ_UI;
const select = (id, label, options) => group(label, choices(id, options));

// step 4: one block per service, shown only when that service was chosen in step 1 (no JS: all blocks visible)
const DETAILS = [
  { for: 'battery', title: 'Stromspeicher', fields: [select('kapazitaet', 'Gewünschte Kapazität', ['5–10 kWh', '10–15 kWh', '15–20 kWh', '20+ kWh', 'Ich bin mir nicht sicher']), select('notstrom', 'Notstromversorgung', ['Kritische Verbraucher', 'Gesamtes Haus', 'Nicht benötigt'])] },
  { for: 'wallbox', title: 'Wallbox', fields: [select('eauto', 'E-Auto', ['Vorhanden', 'Geplant', 'Nein']), select('ladeleistung', 'Ladeleistung', ['7,4 kW', '11 kW', '22 kW', 'Ich bin mir nicht sicher'])] },
  { for: 'heatpump', title: 'Wärmepumpe', fields: [select('heizung', 'Aktuelles Heizsystem', ['Gas', 'Öl', 'Elektro', 'Wärmepumpe', 'Sonstiges'])] }, // „Öl" NEU; live „Planen Sie eine Wärmepumpe?" dropped (already chosen in step 1)
  { for: 'ac', title: 'Klimaanlage', fields: [select('raeume', 'Wie viele Räume möchten Sie kühlen?', ['1 Raum', '2 Räume', '3 oder mehr'])] }, // NEU – bitte prüfen
  { for: 'management', title: 'Energiemanagement', fields: [select('prioritaet', 'Priorität', ['Kosteneinsparung', 'Autarkie', 'Komfort']), select('dyntarif', 'Dynamische Stromtarife verfügbar?', ['Ja', 'Nein', 'Ich bin mir nicht sicher'])] },
];

const step4 = `<fieldset class="quiz__step" data-quiz-step="4">
            <legend class="quiz__q" tabindex="-1">Produktspezifische Angaben</legend>
            ${DETAILS.map((d) => `<div class="quiz__block" data-quiz-for="${d.for}">
              <h3 class="quiz__block-title">${d.title}</h3>
              ${d.fields.join('\n              ')}
            </div>`).join('\n            ')}
            <p class="field__hint quiz__block" data-quiz-for="pv-only">Wir berechnen die optimale PV-Konfiguration basierend auf Ihren Dachangaben.</p>
            <p class="field__hint quiz__block" data-quiz-for="unsure">Wir erstellen die optimale Konfiguration basierend auf Ihren Angaben.</p>
            <div class="quiz__actions">
              <button class="quiz__back" type="button" data-quiz-back>← Zurück</button>
              <button class="btn" type="button" data-quiz-next>Weiter</button>
            </div>
          </fieldset>`;

const step5 = (k = '') => `<fieldset class="quiz__step" data-quiz-step="5">
            <legend class="quiz__q" tabindex="-1">Kontakt</legend>
            <div class="quiz__row quiz__row--2">
              <div class="field"><label class="field__label" for="qz-name${k}">Name *</label><input class="input" id="qz-name${k}" type="text" name="name" autocomplete="name" required></div>
              <div class="field"><label class="field__label" for="qz-tel${k}">Telefon / WhatsApp *</label><input class="input" id="qz-tel${k}" type="tel" name="tel" autocomplete="tel" placeholder="+49…" required></div>
            </div>
            <div class="field"><label class="field__label" for="qz-mail${k}">E-Mail <span class="field__optional">(optional)</span></label><input class="input" id="qz-mail${k}" type="email" name="email" autocomplete="email"></div>
            <div class="field"><label class="field__label" for="qz-msg${k}">Kommentar <span class="field__optional">(optional)</span></label><textarea class="textarea" id="qz-msg${k}" name="kommentar" rows="3" placeholder="Zusätzliche Informationen …"></textarea></div>
            ${check('consent', '1', 'Ich stimme der Verarbeitung meiner Daten gemäß <a href="/datenschutzerklarung/">Datenschutzerklärung</a> zu. *')}
            ${error('Bitte geben Sie Name und Telefonnummer an und stimmen Sie der Datenverarbeitung zu.')}
            <div class="quiz__actions">
              <button class="quiz__back" type="button" data-quiz-back>← Zurück</button>
              <button class="btn" type="submit">Berechnung anfordern</button>
            </div>
            <p class="field__hint">Kostenlos und unverbindlich. Wir melden uns in Kürze mit Ihrer individuellen Berechnung.</p>
          </fieldset>`;

// the whole form; `k` suffixes the ids on the kombi page
const form = (k = '', tiles = 'studio') => {
  const steps = quizSteps({ page: true, tiles }) + '\n\n          ' + step4 + '\n\n          ' + step5(k);
  return `<!-- [[TODO: 4.5 — quiz submission (mail + log as in the old theme), spam protection]] -->
        <form class="quiz__form quiz__form--page" action="/vielen-dank/" method="post" enctype="multipart/form-data" data-module="quiz" data-quiz-page novalidate>
          <div class="quiz__progress" aria-hidden="true"><span>Schritt <b data-quiz-num>1</b> von 5</span><span class="quiz__bar"><i></i></span></div>

          ${k ? steps.replace(/id="qz-([a-z]+)"/g, `id="qz-$1${k}"`).replace(/for="qz-([a-z]+)"/g, `for="qz-$1${k}"`) : steps}
        </form>`;
};

const intro = (k = '') => `<div class="quiz-page__intro">
          <nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="/quiz/" aria-current="page">Systemberechnung</a></li></ol>
          </nav>
          <p class="eyebrow">In 5 Schritten</p>
          <h1 class="quiz-page__title" id="hero-title${k}">Wir starten Ihre persönliche Systemberechnung</h1>
          <p class="quiz-page__lead">Beantworten Sie 5 kurze Fragen – wir erstellen für Sie eine individuelle Ersparnisberechnung und eine passende Systemkonfiguration.</p>
          <ul class="quiz__facts"><li>Kostenlose Beratung</li><li>Angebot innerhalb von 1–2 Werktagen</li></ul>
        </div>`;

// the house (low view) — every part hidden until chosen; flows: pv-home always with PV, the others with their part
const house = `<figure class="qz-house" data-module="quizhouse" data-has="">
          <div class="qz-house__stage">
            ${HOUSE2.low.svg(['pv-home', 'pv-batt', 'pv-car', 'pv-hp'])}
            <span class="qz-house__chip qz-house__chip--ac" data-chip="ac">${icon('plus')} Klimaanlage</span>
            <span class="qz-house__chip qz-house__chip--ems" data-chip="management">${icon('plus')} Nobil.Pro Energiemanagement</span>
          </div>
          <figcaption class="qz-house__sum">
            <span class="qz-house__label">Ihr System</span>
            <span class="qz-house__empty" data-sum-empty>Wählen Sie in Schritt 1, was Sie interessiert – Ihr Haus entsteht hier.</span>
            <ul class="qz-house__list" data-sum-list aria-live="polite"></ul>
          </figcaption>
        </figure>`;

// A „Haus": intro + form left, the house sticky right (wide screens) / above the form (phones: small)
const pageHouse = (k = '') => `<section class="quiz-page quiz-page--house" aria-labelledby="hero-title${k}">
      <div class="container quiz-page__grid">
        ${intro(k)}
        <div class="quiz-page__main">
        ${form(k)}
        <p class="quiz__call">Lieber persönlich? ${TEL} · Mo–Sa, 07:30–18:00 Uhr</p>
        </div>
        <aside class="quiz-page__aside" aria-label="Vorschau Ihres Systems">
        ${house}
        </aside>
      </div>
    </section>`;

// B „Fokus": graphite stage, centred column, one big question at a time (Typeform-like), no distraction
const pageFocus = (k = '', tiles = 'studio') => `<section class="quiz-page quiz-page--focus on-dark" aria-labelledby="hero-title${k}">
      <div class="container quiz-page__col">
        ${intro(k)}
        ${form(k, tiles)}
        <p class="quiz__call">Lieber persönlich? ${TEL} · Mo–Sa, 07:30–18:00 Uhr</p>
      </div>
    </section>`;

export const QUIZ_PAGE = {
  title: 'Systemberechnung in 5 Schritten | Nobil Solar', // NEU (live: „Quiz - Nobil")
  description: 'Beantworten Sie 5 kurze Fragen – wir erstellen für Sie eine individuelle Ersparnisberechnung und eine passende Systemkonfiguration.',
};
export const QUIZ_VARIANTS = { house: pageHouse, focus: pageFocus, 'focus-illus': (k) => pageFocus(k, 'parts') }; // focus = B with the product tiles ✓; focus-illus = B with the old illustrations
