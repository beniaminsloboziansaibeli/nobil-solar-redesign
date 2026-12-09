// Stromspeicher (task 3.10) — copy from docs/content/stromspeicher.md (live) unless marked NEU.
import { BENEFITS, serviceBenefits, FACT, faq, STEP_NOTE } from './shared.mjs';

const MODELS_LIVE = [
  { name: 'All-in-One-Energiespeicher', facts: ['All-in-One-Energiespeicher mit integriertem Wechselrichter und intelligentem Energiemanagement für maximale Eigenversorgung.', 'Modulares System mit Notstromfunktion und optimaler Steuerung von PV-Anlage, Speicher und E-Mobilität.', 'Modernes Premium-Design für Einfamilienhäuser mit smarter App-Steuerung und hoher Energieeffizienz.'] },
  { name: 'Modulares Speichersystem', facts: ['Modulares Speichersystem mit flexibler Erweiterung für Haushalte jeder Größe.', 'DC-gekoppelte Lösung für besonders effiziente Nutzung des Solarstroms ohne doppelte Umwandlung.', '3-phasige Ersatzstromversorgung mit solarem Nachladen für maximale Unabhängigkeit bei Stromausfall.'] },
  { name: 'Hybrid-Wechselrichter', facts: ['Hybrid-Wechselrichter mit integrierter Notstromfunktion und Anschlussmöglichkeit für Batteriespeicher.', 'Intelligente Steuerung von Stromerzeugung, Speicherung und Energieverbrauch in einem System.', 'Flexible Lösung für PV-Anlagen mit Eigenverbrauchsoptimierung und Smart-Home-Integration.'] },
];

// E „Marken" (user 2026-11-15: only Fronius Reserva + SolaX X3-HYB-G4 PRO; the unbranded All-in-One card + its figures removed).
// Figures only from the manufacturers: fronius.com Reserva page („Technische Daten“), SolaX datasheet X3-HYB-G4 PRO V2.4.1 (DE)
// + de.solaxpower.com warranty page. Profiles, facts wording, guide, intro: NEU – bitte prüfen.
const SP_ROWS = [
  { label: 'Gerät', key: 'type', table: 1 },
  { label: 'Speicherkapazität', cardLabel: 'Kapazität', key: 'capacity', card: 1, table: 1 },
  { label: 'Leistung', key: 'power', card: 1, table: 1 },
  { label: 'Batterie', key: 'battery', card: 1, table: 1 },
  { label: 'Notstrom', key: 'backup', card: 1, table: 1 },
  { label: 'Erweiterung', key: 'extend', table: 1 },
  { label: 'Kompatibel mit', key: 'compat', table: 1 },
  { label: 'Wirkungsgrad', key: 'eff', table: 1 },
  { label: 'Schutzart', key: 'ip', table: 1 },
  { label: 'Monitoring', key: 'app', table: 1 },
  { label: 'Garantie', key: 'warranty', card: 1, table: 1 },
];
const BRANDS = [
  {
    id: 'fronius', logo: 'fronius', name: 'Fronius', tech: 'Batteriespeicher · LFP · DC-gekoppelt',
    profile: 'Der Speicher für das Fronius-System',
    facts: [
      'Hochvoltbatterie mit DC-Kopplung – Solarstrom wird nahezu verlustfrei geladen',
      'Lithium-Eisenphosphat (LFP) für hohe Langlebigkeit',
      'Abgestimmt auf die Fronius Hybrid-Wechselrichter GEN24 Plus und Verto Plus',
      'Notstrom fürs ganze Haus mit Fronius Backup Controller &amp; Switch',
      'Monitoring mit Solar.web – Daten ausschließlich auf europäischen Servern',
    ],
    models: [
      { name: 'Reserva', short: '6,3 bis 15,8 kWh', img: { name: 'products/fronius-reserva', w: 1200, h: 1200, alt: 'Fronius Reserva Batteriespeicher' },
        figure: { pre: '6,3–', num: '15,8', unit: ' kWh', label: 'nutzbare Kapazität – mit 2 bis 5 Modulen' },
        type: 'Hochvolt-Batteriespeicher, DC-gekoppelt', capacity: '6,3–15,8 kWh (2–5 Module)', power: '', battery: 'Lithium-Eisenphosphat (LFP)',
        backup: 'Full Backup mit GEN24 Plus und Backup Controller &amp; Switch', extend: 'bis zu 4 Batterien parallel',
        compat: 'Fronius Primo / Symo GEN24 Plus, Verto Plus', eff: '–', ip: 'IP65 (innen und geschützt außen)', app: 'Fronius Solar.web', warranty: '10 Jahre' },
    ],
  },
  // Sigenergy (user 2026-11-19, market report: fast-growing brand, sold by Nobil — already on the Notstrom page). Facts only from
  // sigenergy.com/de/products/sigenstor (+ /spec, read 2026-11-19); 108,48 kWh with Gateway HomePro from the Notstrom data.
  {
    id: 'sigenstor', logo: 'sigenergy', name: 'Sigenergy', tech: '5-in-1-Energiespeicher · modular',
    profile: 'Speicher, Wechselrichter und Energiemanagement in einem Turm',
    facts: [
      'PV-Wechselrichter, Batterie-Wechselrichter, Batteriemodule, EMS und optionales DC-Lademodul in einem System',
      'Modular stapelbar: 1 bis 6 Batteriemodule pro Controller',
      '100 % nutzbare Entladetiefe',
      'Mit dem Sigen Energy Gateway: Notstrom mit 0 ms Umschaltzeit',
      'Schutzart IP66 – innen und außen installierbar',
    ],
    models: [
      { name: 'SigenStor', short: '5-in-1', img: { name: 'products/sigenstor', w: 1200, h: 1200, alt: 'Sigenergy SigenStor Energiespeicher' },
        figure: { num: '5-in-1', label: 'Wechselrichter, Speicher und Energiemanagement' },
        type: 'All-in-One-Energiespeicher mit Hybrid-Wechselrichter', capacity: 'modular, 1–6 Batteriemodule · bis 108,48 kWh mit Gateway HomePro', power: '–',
        battery: '–', backup: '0 ms mit Sigen Energy Gateway', extend: 'stapelbar, mehrere SigenStor parallel',
        compat: 'Sigen Energy Gateway, Sigen EV-DC-Lademodul', eff: 'max. 98,1–98,4 % (dreiphasig)', ip: 'IP66', app: 'mySigen App', warranty: '–',
        sheet: 'https://www.sigenergy.com/de/products/sigenstor/spec' },
    ],
  },
  {
    id: 'solax', logo: 'solax', name: 'SolaX', tech: 'Hybrid-Wechselrichter · 3-phasig · 4–15 kW',
    ambient: { name: 'ambient/solax-wandhalterung', w: 1920, h: 940, pos: '30%', alt: 'SolaX Hybrid-Wechselrichter an der Hauswand' }, // 3c.4 Split band
    profile: 'Der Hybrid-Wechselrichter für Speicher und Notstrom',
    facts: [
      'Für PV-Anlagen bis 30 kWp – bis zu 200 % PV-Überdimensionierung',
      '2 bis 3 MPP-Tracker für mehrere Dachflächen',
      'Notstrom (EPS) mit bis zu 200 % Leistung für 10 s',
      'Betriebsmodi auch für dynamische Stromtarife',
      'Schutzart IP66',
    ],
    models: [
      { name: 'X3-HYB-G4 PRO', short: '4 bis 15 kW', img: { name: 'products/solax-x3-hyb-g4-pro', w: 516, h: 516, alt: 'SolaX Hybrid-Wechselrichter X3-HYB-G4 PRO' },
        figure: { pre: '&lt;', num: '10', unit: ' ms', label: 'Umschaltzeit auf Notstrom' },
        type: 'Dreiphasiger Hybrid-Wechselrichter', capacity: '', power: '4–15 kW (7 Leistungsklassen)', battery: 'LFP-Hochvoltbatterien (130–800 V), 2 Anschlüsse',
        backup: 'EPS, Umschaltzeit &lt; 10 ms', extend: '2 Batterieanschlüsse', compat: '–', eff: 'max. 98,0 % · europ. 97,7 %', ip: 'IP66',
        app: 'SolaXCloud', warranty: '5 Jahre, 10 Jahre mit SolaXCloud-Anbindung',
        sheet: 'https://de.solaxpower.com/uploads/file/solax-x3-hyb-g4-pro-datenblatt-de.pdf' },
    ],
  },
];

export default {
  slug: 'stromspeicher', file: 'stromspeicher.html', url: '/stromspeicher/', name: 'Stromspeicher', quiz: 'battery',
  title: 'Stromspeicher Augsburg | Preise, Dimensionierung &amp; Einbau | Nobil Solar',
  description: 'Stromspeicher 5–20+ kWh für mehr Eigenverbrauch und auf Wunsch Notstrom⚡ Fronius Reserva und SolaX → hohe Alltagstauglichkeit und bessere Wirtschaftlichkeit ☝ Fachgerechte Installation und Inbetriebnahme ⬆ Garantien je nach Hersteller', // NEU – was „Top-Komponenten … Bis zu 40 Jahre Garantie“ (40 J. = modules only)
  hero: {
    eyebrow: 'Mehr Eigenverbrauch, auf Wunsch Notstrom', // from the meta description
    h1: 'Stromspeicher',
    lead: 'Speichern Sie Ihre Solarenergie und nutzen Sie sie gezielt in den Abend- und Nachtstunden. Ihr Photovoltaik-Speicher steigert Ihre Unabhängigkeit, senkt nachhaltig Ihre Energiekosten und bietet zusätzliche Sicherheit bei Stromausfällen.',
    media: { id: 'S2', img: 'services/speicher', w: 2560, h: 1429, pos: '64%', alt: 'Stromspeicher und Wechselrichter an der Wand eines Hauswirtschaftsraums' },
    facts: [FACT.google, FACT.offer, { pre: 'bis zu', num: '85', unit: ' %', label: 'Ihres Solarstroms selbst nutzen' }],
  },
  flow: {
    theme: 'battery', // task 3.10b: the battery stage (level/state per stop = illustrative)
    eyebrow: 'Ein Tag mit Ihrem Stromspeicher', // NEU – bitte prüfen
    title: 'Warum ein Batteriespeicher sinnvoll ist',
    stops: [
      { id: 'mittag', time: 'Mittags', title: 'Ersparnis und volle Kontrolle', sun: 'high', level: 90, state: 'Lädt mit Solarstrom', text: 'Ihr Solarstromspeicher nimmt tagsüber überschüssige Energie aus den Modulen auf und versorgt Ihr Zuhause abends und nachts – ohne teuren Netzstrom zu beziehen.', flows: ['pv-home', 'pv-batt'] },
      { id: 'abend', time: 'Abends', title: 'Flexible Nutzung von Tarifen', sun: 'down', level: 45, state: 'Versorgt Ihr Haus', text: 'Am Abend versorgt der Speicher Ihr Haus mit dem Solarstrom des Tages. Mit einem dynamischen Stromtarif kann er zusätzlich zu günstigen Tarifzeiten laden – so optimieren Sie Ihre Kosten und steigern Ihre Unabhängigkeit.', flows: ['batt-home'] },
      { id: 'notstrom', time: 'Stromausfall', title: 'Maximale Energieunabhängigkeit', sun: 'down', level: 70, state: 'Notstrom aktiv', text: 'Mit Notstromfunktion bleibt Ihr Haus auch bei Netzstörungen versorgt: Wichtige Verbraucher werden automatisch aus dem Batteriespeicher gespeist.', flows: ['batt-home'], gridOff: true },
    ],
  },
  reasons: {
    title: 'So rechnet sich Ihr Stromspeicher', // NEU – bitte prüfen (AUDIT 6.10; live: „Batteriespeichersysteme amortisieren sich …“)
    items: [
      { title: 'Geringerer Netzstrombezug', text: 'Ihr Batteriespeicher speichert überschüssige Solarenergie, kann mit einem dynamischen Tarif günstigen Netzstrom laden und reduziert Lastspitzen – so sinken Ihre Stromkosten und Sie werden unabhängiger vom Energieversorger.' },
      { title: 'Maximaler Eigenverbrauch', text: 'Bis zu 85 % Ihres selbst erzeugten Solarstroms nutzen Sie selbst, auch abends und nachts, statt ihn für eine geringe Vergütung ins Netz einzuspeisen.' },
      { title: 'Schnellere Amortisation', text: 'Beispiel: Eine Anlage mit 10 kW Photovoltaik und 14 kWh Batteriespeicher kostet rund 18.000 €. Je mehr Solarstrom Sie selbst nutzen, desto schneller amortisiert sich die Investition.' },
    ],
  },
  steps: {
    eyebrow: 'So arbeiten wir', title: '3 Schritte zu Ihrem Stromspeicher',
    first: { title: 'Unverbindliche Anfrage stellen', text: 'Füllen Sie unser kurzes Formular aus und senden Sie uns die wichtigsten Eckdaten Ihrer PV-Anlage und Ihres Stromverbrauchs. Diese Informationen bilden die Grundlage für eine präzise Analyse und Ihr individuelles Angebot.', action: 'Systemberechnung starten' }, // action NEU
    next: [
      { title: 'Analyse &amp; individuelles Angebot innerhalb von 1–2 Werktagen', text: 'Unser Experte prüft Ihre Angaben, bestimmt die optimale Speicherkapazität, berücksichtigt Eigenverbrauch und aktuelle Förderprogramme und erstellt innerhalb von 1–2 Werktagen ein transparentes, maßgeschneidertes Angebot.' },
      { title: 'Fachgerechte Installation &amp; intelligente Inbetriebnahme', text: 'Wir installieren Ihren Stromspeicher schlüsselfertig, integrieren ihn nahtlos in Ihre bestehende Anlage und richten die vollständige Steuerung komfortabel über die App ein – für maximale Effizienz, volle Kontrolle und langfristige Betriebssicherheit.' },
    ],
    note: STEP_NOTE,
  },
  products: {
    title: 'Speicher und Wechselrichter, die wir installieren', // NEU (was „Leistungsstarke Stromspeicher“)
    intro: [],
    image: { name: 'products/fronius-reserva', w: 1200, h: 1200, alt: 'Fronius Reserva Batteriespeicher' },
    items: [], // the three unbranded figures (6,6–23,1 kWh, 10 Heimspeicher, 4 MPPT) belonged to the removed All-in-One product
    modelsTitle: 'Systeme, die wir installieren', // NEU
    models: MODELS_LIVE.slice(1), // model names NEU (live: product pictures only)
    note: 'Hinweis: Die endgültige Auswahl an Modellen, Marken und Spezifikationen wird individuell auf Ihr Projekt abgestimmt.', // no „europäische Partner“ (SolaX, Q29)
    cta: 'Kostenlose Beratung',
    // line-up D „Modellreihe" (2026-10-21; All-in-One card removed 2026-11-15, user)
    lineupIntro: 'Wir installieren Speichersysteme führender Hersteller – passend zu Ihrer PV-Anlage, Ihrem Verbrauch und Ihrem Wunsch nach Notstrom.', // NEU
    lineupPhoto: { name: 'ambient/solax-wandhalterung', w: 1920, h: 940, alt: 'Stromspeicher mit Wechselrichter an der Hauswand' }, // SolaX, licensed
    lineup: [
      { brand: 'Fronius · Reserva', name: 'Modulares Speichersystem', img: { name: 'products/fronius-reserva', w: 1200, h: 1200, alt: 'Fronius Reserva Batteriespeicher' }, facts: MODELS_LIVE[1].facts },
      { brand: 'SolaX · X3-HYB-G4 PRO', name: 'Hybrid-Wechselrichter', img: { name: 'products/solax-x3-hyb-g4-pro', w: 516, h: 516, alt: 'SolaX Hybrid-Wechselrichter X3-HYB-G4 PRO' }, facts: MODELS_LIVE[2].facts },
    ],
    // ---- E „Marken" (2026-11-15)
    brandsIntro: [
      'Ein Speichersystem besteht aus Batterie und Hybrid-Wechselrichter. Wir setzen dabei auf drei bewährte Lösungen: das Fronius-System mit dem Batteriespeicher Reserva, den SigenStor von Sigenergy mit integriertem Wechselrichter oder den Hybrid-Wechselrichter SolaX X3-HYB-G4 PRO mit passender LFP-Batterie.',
      'Welche Lösung zu Ihrer PV-Anlage und Ihrem Verbrauch passt, entscheiden wir gemeinsam bei der Planung.',
    ],
    brands: BRANDS,
    brandsRows: SP_ROWS,
    brandsGuide: {
      title: 'Welche Lösung passt zu Ihrer Anlage?',
      items: [
        { when: 'PV-Anlage mit Fronius-Wechselrichter', pick: 'Fronius Reserva', why: 'abgestimmt auf GEN24 Plus, 6,3–15,8 kWh' },
        { when: 'Alles in einem Gerät, später erweiterbar', pick: 'Sigenergy SigenStor', why: '5-in-1, 1–6 Batteriemodule, Notstrom mit Gateway' }, // NEU – bitte prüfen
        { when: 'Notstrom ohne spürbare Unterbrechung', pick: 'SolaX X3-HYB-G4 PRO', why: 'Umschaltzeit unter 10 ms' },
        { when: 'Große Anlage oder mehrere Dachflächen', pick: 'SolaX X3-HYB-G4 PRO', why: 'bis 30 kWp, bis zu 3 MPP-Tracker' },
      ],
    },
    // ---- 3c.4 showcase (2026-11-17): lead product = a setting (`lead`); figures from BRANDS above (Fronius page, SolaX datasheet).
    // Hotspot texts, captions + `ask`: NEU – bitte prüfen. Fronius: no in-context photo of the Reserva yet (fronius.com blocks downloads).
    showcase: {
      eyebrow: 'Unsere Empfehlung', // NEU – bitte prüfen
      look: 'light', // I — not I2: the battery energy flow is already the page's one dark band
      lead: 'fronius-reserva',
      leads: {
        'fronius-reserva': {
          label: 'Fronius Reserva', brand: 'fronius', model: 0, over: 'left', ask: 'Passt die Fronius Reserva zu Ihrer Anlage?',
          hotspots: [
            { x: '50%', y: '18%', title: 'DC-gekoppelt', text: 'Solarstrom wird nahezu verlustfrei geladen – abgestimmt auf Fronius GEN24 Plus und Verto Plus.' },
            { x: '50%', y: '48%', title: 'Modular', text: '2 bis 5 Module – 6,3 bis 15,8 kWh nutzbare Kapazität, bis zu 4 Batterien parallel.' },
            { x: '50%', y: '78%', title: 'Lithium-Eisenphosphat', text: 'LFP-Zellen für hohe Langlebigkeit – 10 Jahre Garantie.' },
          ],
          tiles: [
            { type: 'img', size: 'hero', cut: true, pos: '88%', img: { name: 'products/fronius-reserva', w: 1200, h: 1200, alt: 'Fronius Reserva Batteriespeicher' } },
            { type: 'badge', title: 'Notstrom fürs ganze Haus', text: 'Mit Fronius GEN24 Plus und Backup Controller &amp; Switch' },
            { type: 'num', pre: '6,3–', num: '15,8', unit: ' kWh', label: 'nutzbare Kapazität – 2 bis 5 Module' },
            { type: 'img', size: 'tall', cut: true, img: { name: 'products/fronius-gen24', w: 1200, h: 1200, alt: 'Fronius Hybrid-Wechselrichter GEN24 Plus' }, caption: 'Dazu passend: GEN24 Plus' },
            { type: 'num', num: '10', unit: ' Jahre', label: 'Garantie' },
            { type: 'num', num: 'IP65', label: 'innen und geschützt außen' },
            { type: 'img', size: 'wide', img: { name: 'ambient/fronius-haus-24-7', w: 1920, h: 1080, alt: 'Einfamilienhaus mit Solaranlage und Garten' }, caption: 'Monitoring mit Fronius Solar.web – Daten auf europäischen Servern' },
            { type: 'cta' },
          ],
        },
        'solax-x3': {
          label: 'SolaX X3-HYB-G4 PRO', brand: 'solax', model: 0, over: 'right', ask: 'Passt der SolaX X3-HYB-G4 PRO zu Ihrer Anlage?',
          hotspots: [
            { x: '29%', y: '57%', title: 'Notstrom (EPS)', text: 'Umschaltzeit unter 10 ms – bis zu 200 % Leistung für 10 s.' },
            { x: '35%', y: '80%', title: '2 bis 3 MPP-Tracker', text: 'Für mehrere Dachflächen – PV-Anlagen bis 30 kWp.' },
          ],
          tiles: [
            { type: 'img', size: 'hero', pos: '25%', img: { name: 'ambient/solax-wandhalterung', w: 1920, h: 940, alt: 'SolaX Hybrid-Wechselrichter an der Hauswand' } },
            { type: 'badge', title: '&lt; 10 ms', text: 'Umschaltzeit auf Notstrom (EPS)' },
            { type: 'num', num: '4–15', unit: ' kW', label: 'Leistung – 7 Leistungsklassen' },
            { type: 'img', size: 'tall', pos: '38%', img: { name: 'ambient/solax-wand', w: 1920, h: 940, alt: 'SolaX Hybrid-Wechselrichter an einer Außenwand im Regen' } },
            { type: 'num', pre: 'max.', num: '98,0', unit: ' %', label: 'Wirkungsgrad' },
            { type: 'num', num: 'IP66', label: 'Schutzart' },
            { type: 'img', size: 'wide', dark: true, img: { name: 'ambient/solax-garage', w: 1920, h: 940, alt: 'Haus mit Garage am Abend' }, caption: 'Betriebsmodi auch für dynamische Stromtarife' },
            { type: 'cta' },
          ],
        },
      },
    },
    brandsTableNote: 'Angaben laut Hersteller (Fronius Produktseite Reserva, SolaX Datenblatt X3-HYB-G4 PRO V2.4.1, Stand 11/2026). Die Fronius Reserva arbeitet mit Fronius-Hybrid-Wechselrichtern, der SolaX X3-HYB-G4 PRO mit kompatiblen LFP-Hochvoltbatterien. Änderungen vorbehalten.',
  },
  benefits: BENEFITS,
  benefitsService: serviceBenefits({ // 3b.2 variant A — items from this page's live copy
    tech: ['Bis zu 85 % Eigenverbrauch Ihres Solarstroms', 'Notstrom bei Netzausfall', 'Modular erweiterbare Speichersysteme', 'Laden zu günstigen Nachtstromtarifen', 'Steuerung und Monitoring per App'],
    setup: ['Analyse von PV-Anlage und Stromverbrauch', 'Optimale Speicherkapazität', 'Nahtlose Einbindung in Ihre bestehende Anlage', 'Registrierung und Fördermittelanträge'],
    brands: 'Speicher und Wechselrichter von Fronius und SolaX', // was „… Fronius, SolaX, BYD und E3/DC“ (only Fronius + SolaX on the page, Q44)
    warranty: 'Garantien für Speicher, Wechselrichter und Installation',
  }),
  quizIntro: 'Starten Sie unsere kurze Systemberechnung und erhalten Sie eine individuelle Kalkulation – der einfachste Weg, Ihr Photovoltaik-Eigenverbrauchspotenzial zu optimieren und Ihre Energiekosten nachhaltig zu senken.',
  faq: faq('stromspeicher'),
};
