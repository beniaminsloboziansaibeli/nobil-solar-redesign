// Klimaanlage (task 3.10) — copy from docs/content/klimaange.md (live). The live page speaks „du" → turned into „Sie"
// (site rule, NEU – bitte prüfen). Wow (DESIGN §7c): no energy flow — the room's climate changes colour per stop.
import { BENEFITS, serviceBenefits, FACT, faq } from './shared.mjs';

const LIVE_MODELS = [
  { name: 'DAIKIN Emura', text: 'Stilvolles Wandgerät mit preisgekröntem Design und höchsten Leistungswerten. Es arbeitet extrem leise (Schalldruck ab nur 19 dB(A)).', facts: ['Coanda-Effekt und 3D-Luftführung für besonders gleichmäßige Temperatur im Raum', 'Heiz-/Kühlleistung: 5,8 kW Heizen, 5,0 kW Kühlen (bis −30 °C Außentemperatur)', 'Höchste Effizienzklasse A+++ (Kühlen &amp; Heizen) – sehr energiesparend'] },
  { name: 'DAIKIN Stylish', text: 'Kompakte Wandklimaanlage mit ausgezeichnetem Design (in Weiß, Silber, Schwarz) und innovativer Technik.', facts: ['Ultrakompaktes Design, verfügbar in Weiß, Silber, Schwarz', 'Intelligenter Luftstrom: Gebogene Auslasslamellen sorgen für gleichmäßige Raumtemperatur', 'Raumtemperatursensor reguliert automatisch den Luftstrom – energiesparend'] },
  { name: 'DAIKIN Perfera', text: 'Leistungsstarke 3-in-1-Klimaanlage (Heizen, Kühlen, Reinigen) mit höchster Effizienz (bis A+++ Kühlen und Heizen) und Komfortfunktionen.', facts: ['3-in-1-Gerät: Heizen (bis 8,2 kW), Kühlen (7,1 kW) und integrierte Luftreinigung', 'Komfort+ Luftverteilung (Coanda, zwei Lamellen) für extrem gleichmäßige Raumtemperatur', 'Sehr leise (Schalldruck ab 19 dB(A) im Flüsterbetrieb)'] },
  { name: 'Bosch Climate Class 8000i', text: 'Premium-Splitgerät mit intelligenter Sensorik und hoher Effizienz – mit 2,5 oder 3,5 kW Kühlleistung, A+++ im Kühl- und Heizmodus.', facts: ['Verfügbar in 2,5 oder 3,5 kW (Kühlen), A+++ Effizienz (Kühlen/Heizen)', 'Integrierter Präsenz-/Bewegungssensor: passt den Luftstrom an, aktiviert den ECO-Modus bei Abwesenheit', 'Plasmacluster-Luftreinigung mit Ionentechnologie – reinigt kontinuierlich die Raumluft'] },
  { name: 'Bosch Climate 3200i', text: 'Hochwertiges Single-Split-Klimagerät (R-32) für moderate Räume, mit mehreren Energiespar-Modi und einem „Wind-Avoid“-Modus ohne Zugluft.', facts: ['Energieeffizient: SEER 7,0, SCOP 4,2 (R32), Kühlklasse A++, Heizklasse A+', 'Kühlleistung ca. 3,6 kW, Heizleistung ca. 3,8 kW', '„Eco“- und „Gear“-Modus für niedrigen Verbrauch, „Wind Avoid“-Luftstrom (kein Zug)'] },
  { name: 'Bosch Climate 7000i', text: 'Stilvolles Single-Split-Wandgerät in drei Farbvarianten mit Kühlleistungen von 2,0 bis 5,0 kW und Klasse A+++ beim Kühlen und Heizen.', facts: ['Leistungsbereiche 2,0–5,0 kW (Kühlen)', 'Höchste Energieeffizienz A+++ (Kühlen &amp; Heizen)', 'Minimalistisches Design in Weiß/Silber/Schwarz'] },
];

// line-up cards reuse the live model copy; the brand moves into the brand line, the name keeps the model only
const MODEL = (name) => {
  const m = LIVE_MODELS.find((x) => x.name === name);
  return { name: name.replace(/^(DAIKIN|Bosch) /, ''), text: m.text, facts: m.facts };
};

// E „Marken" (user 2026-11-13: Midea, Bosch, Daikin; models chosen by the user). Figures only from the manufacturers:
// Midea product pages midea.com/de (sizes 09/12/18/24) + EU-Datenblätter; Bosch product pages + „Split-Klima Gesamtbroschüre
// 2026" + Produktdatenblätter; Daikin „Technische Produktdaten" on daikin.de (FTXJ-AW9/RXJ-A9, FTXM-A/RXM-A9, FTXA-CW/RXA-A8+B8).
// Sound = indoor sound pressure, lowest stage. Profiles, facts wording, guide, intro: NEU – bitte prüfen.
const KL_ROWS = [
  { label: 'Bauart', key: 'type', table: 1 },
  { label: 'Kühlleistung', key: 'cool', card: 1, table: 1 }, { label: 'Heizleistung', key: 'heat', card: 1, table: 1 },
  { label: 'Energieeffizienz', cardLabel: 'Effizienz', key: 'class', card: 1, table: 1 },
  { label: 'SEER (Kühlen)', key: 'seer', table: 1 }, { label: 'SCOP (Heizen)', key: 'scop', table: 1 },
  { label: 'Kältemittel', key: 'refrigerant', card: 1, table: 1 },
  { label: 'Schalldruck innen', cardLabel: 'Schall innen', key: 'sound', card: 1, table: 1 },
  { label: 'Heizbetrieb bis Außentemperatur', key: 'heatMin', table: 1 },
  { label: 'Steuerung', key: 'app', table: 1 }, { label: 'Luftreinigung', key: 'air', table: 1 },
  { label: 'Garantie', key: 'warranty', table: 1 },
];
const MIDEA_SHEET = 'https://www.midea.com/content/dam/midea-aem/de/hvac/rac-raumklimager%C3%A4te/';
const BOSCH_SHEET = 'https://b5-web-product-data-service.azurewebsites.net/pdf/de-DE/';
const BRANDS = [
  {
    id: 'midea', logo: 'midea', name: 'Midea', tech: 'Wandgerät · R32 · WLAN',
    profile: 'Effiziente Wandgeräte in vier Leistungsgrößen',
    facts: [
      'Steuerung per Midea SmartHome App (WLAN)',
      'Heizbetrieb bis –20 °C Außentemperatur',
      'Je vier Leistungsgrößen bis 7,0 kW Kühlleistung',
      'Installation und Inbetriebnahme nur durch einen zertifizierten Fachbetrieb – Voraussetzung für die Garantie (laut Midea)',
    ],
    common: { type: 'Wandgerät, Single-Split', refrigerant: 'R32', heatMin: '–20 °C', app: 'WLAN, Midea SmartHome App', warranty: '–' },
    models: [
      { name: 'All Easy Pro', short: 'A+++ in allen Größen', img: { name: 'products/midea-all-easy-pro', w: 1045, h: 442, alt: 'Midea All Easy Pro Wandgerät' },
        figure: { num: 'A+++', label: 'im Kühlen – in allen vier Leistungsgrößen' },
        cool: '2,7–7,0 kW', heat: '3,1–7,3 kW', class: 'Kühlen A+++ · Heizen A++ bis A+', seer: '8,5–8,6', scop: '4,2–4,6',
        sound: 'ab 21,5 dB(A)', air: '–',
        sheet: `${MIDEA_SHEET}all-easy-pro/EU-Dattenblatt-All-Easy-Pro.pdf` },
      { name: 'Xtreme Save Pro', short: 'Doppelter Filter', img: { name: 'products/midea-xtreme-save-pro', w: 1071, h: 467, alt: 'Midea Xtreme Save Pro Wandgerät' },
        figure: { pre: 'bis', num: '8,8', label: 'SEER – Kühlen A+++ (2,6 und 3,5 kW)' },
        cool: '2,6–7,0 kW', heat: '3,2–7,3 kW', class: 'Kühlen A+++ bis A++ · Heizen A++ bis A+', seer: '6,4–8,8', scop: '4,0–4,6',
        sound: 'ab 19 dB(A)', air: 'Proactive Pure mit doppeltem Filter, i-Clean Selbstreinigung',
        sheet: `${MIDEA_SHEET}xtreme-save-pro-/EUPI-XtremeSavePro.pdf` },
    ],
  },
  {
    id: 'bosch', logo: 'bosch.svg', name: 'Bosch', tech: 'Wandgerät · R32 / R290',
    profile: 'Drei Wandgeräte – vom Einstieg bis zur Premiumklasse',
    facts: [
      '5 Jahre Garantie auf alle Split-Klimageräte von Bosch',
      'Climate 7000i: Heizbetrieb bis –30 °C, WLAN ab Werk, drei Farben',
      'Climate 6000iP mit natürlichem Kältemittel R290',
      'Climate 7000i laut Bosch förderfähig über die KfW (BEG Einzelmaßnahmen) – je nach Voraussetzungen',
      'Steuerung über die Bosch HomeCom Easy App (Climate 3200i und 6000iP mit WLAN-Zubehör)',
    ],
    common: { type: 'Wandgerät, Single-Split', refrigerant: 'R32', warranty: '5 Jahre' },
    models: [
      { name: 'Climate 7000i', tab: '7000i', short: 'Premium', img: { name: 'products/bosch-climate-7000i', w: 1200, h: 983, alt: 'Bosch Climate 7000i Innen- und Außengerät' },
        figure: { pre: 'bis', num: '10,1', label: 'SEER – A+++ im Kühlen und Heizen' },
        cool: '2,0–5,0 kW', heat: '2,3–5,6 kW', class: 'Kühlen A+++ · Heizen A+++', seer: '8,5–10,1', scop: '4,6–5,1',
        sound: '19 dB(A) im Silent Mode', heatMin: '–30 °C', app: 'WLAN ab Werk, HomeCom Easy App', air: 'Erweiterter Ionisator',
        sheet: `${BOSCH_SHEET}7733703118.pdf` },
      { name: 'Climate 6000iP', tab: '6000iP', short: 'R290', img: { name: 'products/bosch-climate-6000ip', w: 1200, h: 994, alt: 'Bosch Climate 6000iP Innen- und Außengerät' },
        figure: { num: 'R290', label: 'natürliches Kältemittel (GWP 0,02)' },
        cool: '2,6–3,5 kW', heat: '2,9–3,8 kW', class: 'Kühlen A+++ · Heizen A++', seer: '8,8 (2,6 kW)', scop: '4,6',
        refrigerant: 'R290 (natürlich)', sound: 'ab 28 dB(A)', heatMin: '–15 °C', app: 'WLAN als Zubehör, HomeCom Easy App', air: 'Ionisator und Bio-Filter',
        sheet: `${BOSCH_SHEET}7733704025.pdf` },
      { name: 'Climate 3200i', tab: '3200i', short: 'Einstieg', img: { name: 'products/bosch-climate-3200i', w: 1200, h: 1012, alt: 'Bosch Climate 3200i Innen- und Außengerät' },
        figure: { pre: '2,6–', num: '7,0', unit: ' kW', label: 'Kühlleistung in vier Größen' },
        cool: '2,6–7,0 kW', heat: '', class: 'Kühlen A++ · Heizen A+', seer: '6,4–7,4', scop: '4,0–4,2', // heat: Bosch's page states none; the brochure row repeats the 7000i row (Q43)
        sound: 'ab 32 dB(A)', heatMin: '–15 °C', app: 'WLAN über Gateway (Zubehör), HomeCom Easy App', air: '–' },
    ],
  },
  {
    id: 'daikin', logo: 'daikin.svg', name: 'Daikin', tech: 'Wandgerät · R32 · Onecta App',
    profile: 'Flüsterleise Wandgeräte ab 19 dB(A)',
    facts: [
      'Schalldruck im Flüsterbetrieb ab 19 dB(A)',
      'Saisonale Effizienz bis A+++ im Kühl- und Heizbetrieb',
      'Emura und Perfera: Flash Streamer reduziert Allergene und Gerüche in der Luft',
      'Multi-Split möglich: bis zu 5 Innengeräte an einem Außengerät',
    ],
    common: { type: 'Wandgerät, Single-Split', refrigerant: 'R32', sound: 'ab 19 dB(A) im Flüsterbetrieb', app: 'Onecta App', warranty: '–' },
    models: [
      { name: 'Emura', short: 'Design', img: { name: 'products/daikin-emura', w: 1000, h: 1333, alt: 'Daikin Emura Wandgerät', fill: true },
        figure: { pre: 'ab', num: '19', unit: ' dB(A)', label: 'im Flüsterbetrieb' },
        cool: '2,0–5,0 kW', heat: '2,5–5,8 kW', class: 'A+++ bis A++', seer: '7,33–8,75', scop: '4,6–5,15',
        heatMin: '–21 °C', air: 'Flash Streamer' },
      { name: 'Perfera', short: 'Effizienz', img: { name: 'products/daikin-perfera', w: 1000, h: 1000, alt: 'Daikin Perfera Wandgerät', fill: true },
        figure: { pre: 'bis', num: '9,47', label: 'SEER – A+++ im Kühlen und Heizen (2,5 und 3,5 kW)' },
        cool: '2,5–5,0 kW', heat: '2,8–5,8 kW', class: 'A+++ bis A++', seer: '7,8–9,47', scop: '4,8–5,2',
        heatMin: '–21 °C (5,0 kW: –15 °C)', air: 'Flash Streamer, Filter auf Silberbasis' },
      { name: 'Stylish', short: 'Kompakt', img: { name: 'products/daikin-stylish', w: 1000, h: 1333, alt: 'Daikin Stylish Wandgerät', fill: true },
        figure: { pre: 'nur', num: '189', unit: ' mm', label: 'Gerätetiefe – äußerst kompakt' },
        cool: '2,0–5,0 kW', heat: '2,5–5,8 kW', class: 'A+++ bis A++', seer: '7,33–8,75', scop: '4,6–5,15',
        heatMin: '–15 °C', air: '–' },
    ],
  },
];

export default {
  slug: 'klimaange', file: 'klimaange.html', url: '/klimaange/', name: 'Klimaanlage', quiz: 'ac',
  title: 'Klimaanlage mit Solarstrom Augsburg – Kühlen &amp; Heizen | Nobil Solar',
  description: 'Klimaanlage mit eigenem Solarstrom betreiben und Betriebskosten senken. Split-Klimageräte von Midea, Bosch und Daikin bis A+++, Montage in 1–2 Tagen. Jetzt kostenlos beraten lassen.', // NEU – bitte prüfen (was „quasi zum Nulltarif“)
  hero: {
    eyebrow: 'Kühlen &amp; Heizen mit Solarstrom', // from the title
    h1: 'Solar-Klimaanlage', // live without the hyphen
    lead: 'Sorgen Sie 365 Tage im Jahr für das perfekte Klima in Ihrem Zuhause. Kühlen Sie im Sommer und heizen Sie sparsam im Winter mit hochmodernen Klimaanlagen von Nobil Solar.',
    media: { id: 'S4', img: 'services/klimaanlage', w: 2560, h: 1429, pos: '70%', alt: 'Klimaanlage an der Wohnzimmerwand über einem Sofa' },
    facts: [FACT.google, { num: '1–2', unit: ' Tage', label: 'Montage' }, { num: '5', unit: ' Jahre', label: 'Garantie' }],
  },
  flow: {
    theme: 'climate',
    image: { name: 'products/bosch-climate-7000i-innen', w: 1160, h: 400 }, // top unit (A+++ cooling + heating), cropped from Bosch's set shot
    eyebrow: '365 Tage Wohlfühlklima', // NEU – bitte prüfen
    title: 'Klimaanlage + PV-Strom = perfekte Kombination',
    intro: 'Unsere Klimaanlagen arbeiten nach dem Wärmepumpenprinzip. Tagsüber, wenn Ihre Photovoltaikanlage produziert, läuft die Klimaanlage mit Ihrem eigenen Solarstrom – das senkt die Betriebskosten deutlich.', // NEU – fact check 2026-11-13 (was „optimiert … quasi null Betriebskosten“)
    stops: [
      { id: 'kuehlen', time: 'Sommer', title: 'Kühlen', sun: 'cool', text: 'Genießen Sie angenehme Kühle – auch an heißen Sommertagen. Ihre Klimaanlage kühlt Ihren Raum schnell und effizient, selbst während intensiver Hitzewellen – genau dann, wenn die Sonne scheint.' },
      { id: 'heizen', time: 'Winter', title: 'Heizen', sun: 'warm', text: 'Genießen Sie maximalen Wärmekomfort. Unsere modernen Split-Klimaanlagen heizen zuverlässig auch bei Minusgraden – je nach Modell bis −30 °C Außentemperatur – als effiziente Ergänzung zur bestehenden Heizung.' }, // NEU – was „bis zu −40 °C“ (no offered model)
      { id: 'luft', time: 'Frühling', title: 'Reine Luft', sun: 'fresh', text: 'Je nach Modell filtern und reinigen Klimageräte die Raumluft, etwa mit Filter, Ionisator oder Flash Streamer. So reduzieren sie Staub, Pollen und Gerüche – für ein angenehmes Raumklima.' }, // NEU – was „entfernen … effektiv, ideal für Allergiker“
      { id: 'trocken', time: 'Herbst', title: 'Entfeuchten', sun: 'dry', text: 'Befreien Sie sich von feuchter Luft. Der Entfeuchtungsmodus senkt die Luftfeuchtigkeit und beugt so Schimmelbildung vor – für ein trockenes, behagliches Zuhause.' }, // NEU – was „verhindern Schimmelbildung“
      { id: 'solar', time: 'Ganzjährig', title: 'Mit eigenem Solarstrom', sun: 'solar', text: 'Sie haben Photovoltaik und einen Speicher? Wir verbinden alles intelligent. Nutzen Sie Ihre eigene Energie zum Kühlen und Heizen und senken Sie so Ihre Energiekosten.', list: ['Leistungszahl (COP) bis 5,0 – aus 1 kWh Strom bis zu 5 kWh Wärme', 'Energieeffizienzklasse bis A+++ – je nach Modell', 'Einbindung in Ihr Energiemanagement – je nach Gerät und System', 'Steuerung per App: Zeitpläne, Temperatur, Betriebsmodi (je nach Modell mit WLAN-Zubehör)'] }, // list NEU – fact check 2026-11-13
    ], // stop titles + seasons NEU; texts = the live „6 Gründe" (Sie-form)
  },
  steps: {
    eyebrow: 'So arbeiten wir', title: '3 Schritte zum perfekten Klima',
    first: { title: 'Beratung &amp; Konzept', text: 'Von Konzept und Design bis hin zu einer Lösung, die speziell für Ihr Zuhause konzipiert ist – wir unterstützen Sie dabei.', action: 'Systemberechnung starten' },
    next: [
      { title: 'Schlüsselfertige Montage', text: 'Zertifizierte Fachhandwerker führen eine saubere, staubarme Montage in der Regel innerhalb von 1–2 Tagen durch.' }, // NEU – was „staubfrei“ (FAQ says „staubarm“)
      { title: 'Genießen &amp; Sparen', text: 'Wir richten das System ein und verbinden es mit Ihrem Smartphone und – wenn vorhanden – mit Ihrer Photovoltaikanlage.' }, // NEU – was „… und den Solarmodulen für maximale Einsparungen“
    ],
    note: 'Richtwerte: Beratung 1 Tag · Vor-Ort-Termin 1–3 Tage · Angebot 1–2 Tage · Montage inkl. Inbetriebnahme in der Regel 1–2 Tage. Der genaue Zeitplan richtet sich nach Ihrem Projekt.', // NEU – the shared TIMES says Montage 1–3 Tage
  },
  products: {
    title: 'Die richtigen Klimaanlagen für Ihr Zuhause',
    intro: ['Unsere Lösungen werden individuell geplant, damit Ihre Klimaanlage optimal zu Ihrem Wohnraum passt – funktional, effizient und optisch perfekt integriert.'],
    image: { name: 'products/air-conditioner-indoor', w: 1600, h: 1066, alt: 'Split-Klimaanlage – Innengerät' },
    items: [],
    models: LIVE_MODELS,
    // line-up D „Modellreihe" (2026-10-25): the live models with manufacturer photos (licence: all products, user).
    // Daikin only publishes close-up packshots (pale blue) → they fill the field; Bosch = cut-out sets (indoor, outdoor, remote).
    lineup: [
      { brand: 'Daikin', img: { name: 'products/daikin-emura', w: 1000, h: 1333, alt: 'Daikin Emura Wandgerät', fill: true }, ...MODEL('DAIKIN Emura') },
      { brand: 'Daikin', img: { name: 'products/daikin-stylish', w: 1000, h: 1333, alt: 'Daikin Stylish Wandgerät', fill: true }, ...MODEL('DAIKIN Stylish') },
      { brand: 'Daikin', img: { name: 'products/daikin-perfera', w: 1000, h: 1000, alt: 'Daikin Perfera Wandgerät', fill: true }, ...MODEL('DAIKIN Perfera') },
      { brand: 'Bosch', name: 'Climate 6000iP', img: { name: 'products/bosch-climate-6000ip', w: 1200, h: 994, alt: 'Bosch Climate 6000iP Innen- und Außengerät' }, text: 'Die nächste Generation der Klimaanlagen mit natürlichem Kältemittel.', facts: ['Erhältlich in zwei Nennkühlleistungen: von 2,6 bis 3,5 kW', 'Energieeffizienzklasse A+++ im Kühlen und A++ im Heizen', '5 Jahre Garantie'] }, // user 2026-10-25: replaces the Climate Class 8000i (out of Bosch's range); copy from bosch-homecomfort.com
      { brand: 'Bosch', img: { name: 'products/bosch-climate-3200i', w: 1200, h: 1012, alt: 'Bosch Climate 3200i Innen- und Außengerät' }, ...MODEL('Bosch Climate 3200i') },
      { brand: 'Bosch', img: { name: 'products/bosch-climate-7000i', w: 1200, h: 983, alt: 'Bosch Climate 7000i Innen- und Außengerät' }, ...MODEL('Bosch Climate 7000i') },
    ],
    lineupOnly: true,
    lineupPhoto: { name: 'ambient/daikin-perfera-wohnzimmer', w: 1000, h: 1333, pos: '50% 26%', alt: 'Wohnzimmer mit Daikin Perfera Klimaanlage an der Wand' },
    note: 'Kombinieren Sie Ihre Klimaanlage mit einem Stromspeicher, einer Wärmepumpe oder weiteren Komponenten. Sie wählen genau das, was Sie brauchen, ohne unnötige Investitionen – geeignet sowohl für neue als auch für bestehende Anlagen.',
    cta: 'Kostenlose Beratung',
    // ---- E „Marken" (2026-11-13)
    brandsIntro: [
      'Wir planen und installieren Split-Klimaanlagen von drei Herstellern: Midea, Bosch und Daikin – Wandgeräte, die im Sommer kühlen und im Winter heizen.',
      'Welches Gerät zu Ihrem Raum passt, entscheiden wir gemeinsam bei der Planung.',
    ],
    brands: BRANDS,
    brandsRows: KL_ROWS,
    brandsGuide: {
      title: 'Welche Klimaanlage passt zu Ihrem Zuhause?',
      items: [
        { when: 'Schlafzimmer, möglichst leise', pick: 'Daikin Perfera', why: 'ab 19 dB(A) im Flüsterbetrieb, SEER bis 9,47' },
        { when: 'Viel heizen, auch bei Frost', pick: 'Bosch Climate 7000i', why: 'A+++ im Heizen, Heizbetrieb bis –30 °C' },
        { when: 'Klimafreundliches Kältemittel', pick: 'Bosch Climate 6000iP', why: 'R290 mit einem GWP von 0,02' },
        { when: 'Große Räume bis 7 kW', pick: 'Midea All Easy Pro', why: 'A+++ im Kühlen in allen vier Größen' },
        { when: 'Wenig Platz an der Wand', pick: 'Daikin Stylish', why: 'nur 189 mm tief' },
      ],
    },
    // ---- 3c showcase (✓ user 2026-11-17): Daikin Perfera as lead, I3 „Panorama“ (living-room photo), Bosch + Midea with model tabs.
    // Figures from BRANDS (Daikin technical data). Badge, captions, `ask`: NEU – bitte prüfen.
    showcase: {
      eyebrow: 'Unsere Empfehlung', // NEU – bitte prüfen
      look: 'pano', models: true,
      lead: 'daikin-perfera',
      leads: {
        'daikin-perfera': {
          label: 'Daikin Perfera', brand: 'daikin', model: 1, over: 'left', ask: 'Passt die Daikin Perfera zu Ihrem Zuhause?',
          tiles: [
            { type: 'img', size: 'hero', pos: '50% 6%', img: { name: 'ambient/daikin-perfera-wohnzimmer', w: 1000, h: 1333, alt: 'Wohnzimmer mit Daikin Perfera Klimaanlage an der Wand' } },
            { type: 'badge', title: 'A+++', text: 'im Kühlen und Heizen (2,5 und 3,5 kW)' },
            { type: 'num', pre: 'bis', num: '9,47', label: 'SEER' },
            { type: 'img', size: 'tall', img: { name: 'products/daikin-perfera-warm', w: 1000, h: 1000, alt: 'Daikin Perfera Wandgerät' } }, // warm background like the living-room photo (user 2026-11-19)
            { type: 'num', pre: 'ab', num: '19', unit: ' dB(A)', label: 'im Flüsterbetrieb' },
            { type: 'num', pre: 'bis', num: '–21', unit: ' °C', label: 'Heizbetrieb bei Außentemperatur (5,0 kW: –15 °C)' },
            { type: 'badge', size: 'wide', title: 'Multi-Split', text: 'Bis zu 5 Innengeräte an einem Außengerät – Emura und Perfera mit Flash Streamer gegen Allergene und Gerüche' },
            { type: 'cta' },
          ],
        },
      },
    },
    brandsTableNote: 'Angaben laut Hersteller (Produktseiten, technische Daten und Datenblätter, Stand 11/2026); Werte je nach Leistungsgröße, Single-Split. Schalldruck innen: niedrigste Stufe. Änderungen vorbehalten.',
  },
  benefits: BENEFITS,
  benefitsService: serviceBenefits({ // 3b.2 variant A — items from this page's live copy
    tech: ['Energieeffizienzklasse bis A+++', 'Kühlen und Heizen mit COP bis 5,0', 'Luftreinigung je nach Modell', 'Betrieb mit eigenem Solarstrom', 'Steuerung per App: Zeitpläne, Temperatur, Betriebsmodi'],
    setup: ['Individuelle Planung für Ihren Wohnraum', 'Saubere, staubarme Montage', 'Montage in der Regel in 1–2 Tagen', 'Einrichtung mit Smartphone und Solaranlage'],
    brands: 'Klimageräte von Midea, Bosch und Daikin',
    warranty: '5 Jahre Garantie',
  }),
  faq: faq('klimaange'),
};
