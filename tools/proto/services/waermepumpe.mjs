// Wärmepumpe Augsburg + München (task 3.10) — copy from docs/content/warmepumpen.md and muenchen-waermepumpen.md (live);
// the München page differs only in its texts (city named), so both come from one function.
import { BENEFITS, serviceBenefits, FACT, faq, MODELS_NOTE } from './shared.mjs';

const VORTEILE = [
  { title: 'Ersparnis und schnelle Amortisation', text: 'Wärme aus der Umgebungsluft ist kostenlos – Brennstoffe werden überflüssig. Feldtests des Fraunhofer ISE zeigen: Wärmepumpen arbeiten auch in Bestandsgebäuden effizient.' },
  { title: 'Attraktive staatliche Förderung', text: 'Über die KfW-Heizungsförderung können bis zu 70 % der förderfähigen Kosten bezuschusst werden – abhängig von Ihren Voraussetzungen. Um den Förderantrag kümmern wir uns gemeinsam mit Ihnen.' },
  { title: 'Mehr Unabhängigkeit', text: 'Keine Bindung an Gas- oder Heizölpreise, keine Schornsteinpflicht und deutlich weniger Wartungsaufwand – für langfristige Versorgungssicherheit.' },
  { title: 'Langfristige Zuverlässigkeit', text: 'Zertifizierte Wärmepumpen arbeiten über viele Jahre zuverlässig, steigern den Wert Ihrer Immobilie und sichern Ihnen dauerhaft planbare Energiekosten.' },
];

const MODELS = [
  { num: 'R290', label: 'natürliches Kältemittel', name: 'Leise Luft-Wasser-Wärmepumpe', facts: ['Besonders leise Luft-Wasser-Wärmepumpe mit natürlichem Kältemittel R290', 'Hohe Vorlauftemperatur und flexible Systemlösung für Neubau und Sanierung', 'Kompaktes Premium-Design mit platzsparender Installation innen und außen'] },
  { pre: 'bis', num: '70', unit: ' °C', label: 'Vorlauftemperatur', name: 'Monoblock mit ViCare App', facts: ['Monoblock-Luft/Wasser-Wärmepumpe mit natürlichem Kältemittel R290 – besonders effizient und zukunftssicher', 'Vorlauftemperatur bis 70 °C – ideal für Sanierungen und bestehende Heizkörper', 'Flüsterleiser Betrieb mit Super-Silent-Technologie und smarter Steuerung per ViCare App'] },
  { pre: 'bis', num: '75', unit: ' °C', label: 'Vorlauftemperatur', name: 'Heizen, Kühlen und Warmwasser', facts: ['Modernes Titanium Design mit integrierter Internet-Schnittstelle für smarte Steuerung', 'Heizen, Kühlen und Warmwasser in einem System – auch für Modernisierungen geeignet', 'Hohe Energieeffizienz bis A++ und Vorlauftemperaturen bis 75 °C'] },
]; // names NEU (live: product pictures only)

// line-up D „Modellreihe" (2026-10-21): Bosch Luft-Wasser-Wärmepumpen — photos + copy from bosch-homecomfort.com
// (category page „Luft-Wasser-Wärmepumpen", user: all Bosch products cleared). Which models Nobil offers: NEU – bitte prüfen.
const BOSCH = [
  { brand: 'Bosch · Compress 3800i AW', name: 'Der attraktive Allrounder', pre: '4–', num: '13', unit: ' kW', label: 'Leistungsbereich', img: { name: 'products/bosch-compress-3800i', w: 1200, h: 844, alt: 'Bosch Luft-Wasser-Wärmepumpe Compress 3800i AW' }, facts: ['Effizient und zuverlässig – fokussiert auf das Wesentliche.', 'Geeignet für Ein- und kleine Mehrfamilienhäuser im Neubau und Bestand.', 'Natürliches Kältemittel R290, förderfähig.'] },
  { brand: 'Bosch · Compress 5800i / 6800i AW', name: 'Die leiseste Wärmepumpe von Bosch', pre: '3,9–', num: '11,6', unit: ' kW', label: 'in fünf Leistungsklassen', img: { name: 'products/bosch-compress-5800i', w: 1200, h: 874, alt: 'Bosch Luft-Wasser-Wärmepumpe Compress 5800i AW' }, facts: ['5800i: die Premium-Lösung und die leiseste Wärmepumpe von Bosch.', '6800i: hohe Vorlauftemperatur – ideal für Sanierungen und Neubauten.', 'Für Ein- und Mehrfamilienhäuser; R290, förderfähig.'] },
  { brand: 'Bosch · Compress 8800i AW', name: 'Das effiziente Kraftpaket', pre: '11–', num: '15', unit: ' kW', label: 'bei A-7/W55 (Kaskade bis 45 kW)', img: { name: 'products/bosch-compress-8800i', w: 1200, h: 976, alt: 'Bosch Luft-Wasser-Wärmepumpe Compress 8800i AW' }, facts: ['Besonders leistungsstark für Altbau und Bestand.', 'Optimal für ältere Einfamilienhäuser und Mehrfamilienhäuser.', 'Natürliches Kältemittel R290, förderfähig.'] },
];

// E „Marken" (user 2026-11-13: Bosch, Viessmann, DVI + Fronius as a small addition). Figures only from the manufacturers:
// Bosch product pages (bosch-homecomfort.com, 11/2026), Viessmann datasheets 6246346 / 6246341 (03/2026), DVI datasheet AW-290 +
// dvi-waermepumpen.de, Fronius Solar-Komplettpaket page. Profiles, guide, intro: NEU – bitte prüfen.
const HP_ROWS = [
  { label: 'Bauart', key: 'type', table: 1 }, { label: 'Heizleistung', key: 'power', card: 1, table: 1 },
  { label: 'Kältemittel', key: 'refrigerant', card: 1, table: 1 }, { label: 'Max. Vorlauftemperatur', cardLabel: 'Vorlauf', key: 'flow', card: 1, table: 1 },
  { label: 'Energieeffizienz', cardLabel: 'Effizienz', key: 'class', card: 1, table: 1 }, { label: 'SCOP', key: 'scop', table: 1 },
  { label: 'Schall', key: 'sound', card: 1, table: 1 }, { label: 'Kühlen', key: 'cooling', table: 1 },
  { label: 'Garantie', key: 'warranty', table: 1 },
];
const BOSCH_SHEET = 'https://b5-web-product-data-service.azurewebsites.net/pdf/de-DE/';
const BRANDS = [
  {
    id: 'bosch', logo: 'bosch.svg', name: 'Bosch', tech: 'Luft-Wasser · R290 · bis 75 °C',
    lead: 1, // 3c.4 showcase: Compress 5800i AW
    ambient: { name: 'ambient/bosch-compress-5800i-terrasse', w: 1486, h: 836, pos: '22%', alt: 'Bosch Compress 5800i AW vor einer Holzfassade auf der Terrasse' },
    profile: 'Drei Leistungsklassen – vom Neubau bis zum Altbau',
    facts: [
      'Natürliches Kältemittel R290, förderfähig',
      'Vorlauftemperatur bis 75 °C – für Neubau und Bestand',
      'Energieeffizienzklasse bis A+++ – Compress 8800i AW auch bei 55 °C Vorlauftemperatur',
      'Compress 3800i AW: Garantieerweiterung auf bis zu 7 Jahre möglich',
    ],
    common: { type: 'Außen- und Inneneinheit', refrigerant: 'R290', flow: 'bis 75 °C', cooling: '–' },
    models: [
      { name: 'Compress 3800i AW', tab: '3800i AW', short: 'Allrounder', img: { name: 'products/bosch-compress-3800i', w: 1200, h: 844, alt: 'Bosch Luft-Wasser-Wärmepumpe Compress 3800i AW' },
        figure: { pre: '4–', num: '13', unit: ' kW', label: 'Leistungsbereich' },
        power: '4–13 kW', class: 'bis A+++', scop: 'bis 5,14 (35 °C) · bis 3,87 (55 °C)', sound: 'sehr geräuscharm', warranty: 'Erweiterung auf bis zu 7 Jahre möglich',
        sheet: `${BOSCH_SHEET}8738218571.pdf` },
      { name: 'Compress 5800i AW', tab: '5800i AW', short: 'Die leiseste', img: { name: 'products/bosch-compress-5800i', w: 1200, h: 874, alt: 'Bosch Luft-Wasser-Wärmepumpe Compress 5800i AW' },
        figure: { num: '46', unit: ' dB(A)', label: 'im Nachtmodus – die leiseste Wärmepumpe von Bosch' },
        power: '3,9–11,6 kW (A-7/W35)', class: 'A+++ (35 °C)', scop: 'bis 4,6 (A7/W35)', sound: '46 dB(A) Schallleistung im Nachtmodus (5-kW-Variante)', cooling: 'ja (EER 3,88 bei A35/W18)',
        sheet: `${BOSCH_SHEET}8738213467.pdf` },
      { name: 'Compress 8800i AW', tab: '8800i AW', short: 'Für den Altbau', img: { name: 'products/bosch-compress-8800i', w: 1200, h: 976, alt: 'Bosch Luft-Wasser-Wärmepumpe Compress 8800i AW' },
        figure: { pre: '11–', num: '15', unit: ' kW', label: 'bei A-7/W55 (Kaskade bis 45 kW)' },
        power: '11–15 kW (A-7/W55), Kaskade bis 45 kW', class: 'A+++ auch bei 55 °C',
        sheet: `${BOSCH_SHEET}7724001331.pdf` },
    ],
  },
  {
    id: 'viessmann', logo: 'viessmann', name: 'Viessmann', tech: 'Monoblock · R290 · Heizen und Kühlen',
    ambient: { name: 'ambient/viessmann-vitocal-250-a-wand', w: 1920, h: 1080, pos: '55%', alt: 'Viessmann Vitocal 250-A, Außeneinheit auf einer Bodenkonsole vor der Hauswand' },
    profile: 'Heizen, Kühlen und Warmwasser in einem System',
    facts: [
      'Vitocal 250-A: Testsieger bei Stiftung Warentest – GUT (2,0), Ausgabe 10/2025',
      'Vorlauftemperatur bis 70 °C bei –10 °C Außentemperatur – für Neubau und Modernisierung',
      'Natürliches Kältemittel R290 mit einem GWP von 0,02',
      'Bedienung per App',
    ],
    common: { type: 'Monoblock, Innen- und Außeneinheit', refrigerant: 'R290', flow: 'bis 70 °C', cooling: 'ja', class: 'A+++ (35 °C) · A++ bis A+++ (55 °C)' },
    // „Duel“ (user 2026-11-19, variant A): the two models compared instead of figures per tab. Every value from the brand data
    // below (Viessmann datasheets 6246346 / 6246341); the claim words and the summary are NEU – bitte prüfen. No price claim (no source).
    duel: {
      show: true, // admin switch (ACF „Vergleich anzeigen“): false = the previous model tabs
      title: 'Vitocal 250&#8209;A oder 150&#8209;A?', // non-breaking hyphens: the title never breaks inside a model name
      rows: [
        { claim: 'Leiser', note: 'bis zu 5 dB(A) weniger', a: '46–50 dB(A)', b: '51–55 dB(A)', label: 'Schallleistung außen (ErP)' },
        { claim: 'Effizienter', note: 'im Jahresmittel', a: 'SCOP bis 5,22', b: 'SCOP bis 5,06', label: 'bei 35 °C Vorlauf' },
        { claim: 'Mehr Leistung', note: 'auch für größere Häuser', a: '2,1–18,5 kW', b: '2,1–14,9 kW', label: 'Heizleistung' },
      ],
      both: ['R290', 'Vorlauf bis 70 °C', 'Heizen, Kühlen und Warmwasser', 'Bedienung per App'],
      summary: 'Der Vitocal 250-A ist leiser, effizienter und Testsieger 10/2025 – der Vitocal 150-A bietet dieselben Grundfunktionen bis 14,9 kW.',
    },
    models: [
      { name: 'Vitocal 250-A', short: 'Testsieger 10/2025', /* dated: Warentest 11/2026 has a new winner (MARKET-PRODUCTS.md) */ img: { name: 'products/viessmann-vitocal-250-a', w: 900, h: 900, alt: 'Viessmann Vitocal 250-A mit Inneneinheit und Außeneinheit, Siegel Stiftung Warentest Testsieger' },
        figure: { pre: 'bis', num: '5,5', label: 'Leistungszahl (COP) bei A7/W35' },
        power: '2,1–18,5 kW', scop: 'bis 5,22 (35 °C)', sound: '46–50 dB(A) außen (ErP)',
        sheet: 'https://www.viessmann.de/content/dam/public-brands/master/products/heat-pump/vitocal-250-a/db-6246346-vitocal-250-a.pdf/_jcr_content/renditions/original.media_file.download_attachment.file/db-6246346-vitocal-250-a.pdf' },
      { name: 'Vitocal 150-A', short: 'Heizen & Kühlen', img: { name: 'products/viessmann-vitocal-150-a', w: 900, h: 900, alt: 'Viessmann Vitocal 150-A mit Inneneinheit und Außeneinheit' },
        figure: { pre: 'bis', num: '5,2', label: 'Leistungszahl (COP) bei A7/W35' },
        power: '2,1–14,9 kW', scop: 'bis 5,06 (35 °C)', sound: '51–55 dB(A) außen (ErP)',
        sheet: 'https://www.viessmann.de/content/dam/public-brands/master/products/heat-pump/vitocal-150-a/db-vitocal-150-a.pdf/_jcr_content/renditions/original.media_file.download_attachment.file/db-vitocal-150-a.pdf' },
    ],
  },
  // Daikin (user 2026-11-19: „pune daikin altherma“). Facts only from daikin.de campaign page „DAIKIN Altherma 4“ (read 2026-11-19).
  // The page says 31 dB(A) „in 2 Metern“ in the text and „in 3 m“ in the footnote → no distance stated here. Photo: daikin.de, licensed.
  {
    id: 'daikin', logo: 'daikin.svg', name: 'Daikin', tech: 'Luft-Wasser · R290 · bis 75 °C',
    profile: 'Aus Europas meistverbauter Wärmepumpenfamilie', // Daikin's own claim
    facts: [
      'Heizen, Kühlen und Warmwasser mit einem Gerät',
      'Vorlauftemperatur bis 75 °C bei –15 °C Außentemperatur (8–14 kW) – für Fußbodenheizung und Heizkörper',
      'Natürliches Kältemittel R290 mit einem GWP von 0,02',
      'Flüsterleise: 31 dB(A) Schalldruck im Nachtbetrieb',
      'In Europa entwickelt und produziert – Steuerung per Daikin Onecta App',
    ],
    models: [
      { name: 'Altherma 4 H', short: '4–14 kW', img: { name: 'products/daikin-altherma-4-h', w: 770, h: 598, alt: 'Daikin Altherma 4 H, Außengerät der Luft-Wasser-Wärmepumpe' },
        figure: { pre: 'bis', num: '75', unit: ' °C', label: 'Vorlauftemperatur bei –15 °C (8–14 kW)' },
        type: 'Hydrosplit, Außen- und Inneneinheit', power: '4 / 6 / 7 / 8 / 10 / 12 / 14 kW', refrigerant: 'R290', flow: 'bis 70 °C (4–7 kW) · bis 75 °C (8–14 kW)',
        class: 'Heizen bis A+++ · Warmwasser bis A+', scop: '–', sound: '31 dB(A) Schalldruck im Nachtbetrieb', cooling: 'ja', warranty: '–',
        sheet: 'https://www.daikin.de/de_de/privatkunden/kampagnen/daikin-altherma-4.html' },
    ],
  },
  {
    id: 'dvi', logo: 'dvi', name: 'DVI', tech: 'Luft-Wasser · Propan R290',
    profile: 'Entwickelt und hergestellt in Dänemark',
    facts: [
      'Vollmodulierend: stufenlos zwischen 10 und 100 % Leistung',
      'Effizient bis –20 °C Außentemperatur',
      'Außeneinheit bis zu 25 Meter vom Gebäude entfernt aufstellbar',
      'Legionellenfreies Warmwasser über einen integrierten Durchlauferhitzer',
      '6 Jahre Garantie – bei jährlicher Wartung durch einen DVI-Fachbetrieb',
    ],
    models: [
      { name: 'AW-290', short: '4–20 kW', img: { name: 'products/dvi-aw-290', w: 1024, h: 987, fill: true, alt: 'DVI Luft-Wasser-Wärmepumpe AW-290, Außeneinheit' },
        figure: { pre: 'bis', num: '70', unit: ' °C', label: 'Vorlauftemperatur' },
        type: 'Außeneinheit + Inneneinheit (Combi oder Single)', power: '4–20 kW (5 Leistungsklassen)', refrigerant: 'R290 (Propan)', flow: 'bis 70 °C',
        sound: 'flüsterleise', cooling: '–', warranty: '6 Jahre (mit jährlicher Wartung)',
        sheet: 'https://dvi-waermepumpen.de/wp-content/uploads/2025/07/Datenblatt-dvi-WP-H-Deutsch.pdf.pdf' },
    ],
  },
];

const page = (city) => {
  const m = city === 'München';
  return {
    slug: m ? 'muenchen-waermepumpen' : 'warmepumpen',
    file: m ? 'muenchen-waermepumpen.html' : 'warmepumpen.html',
    url: m ? '/muenchen-waermepumpen/' : '/warmepumpen/',
    name: m ? 'Wärmepumpen München' : 'Wärmepumpe',
    quiz: 'heatpump',
    title: `Wärmepumpe Installation ${city} | Planung &amp; Einbau vom Profi | Nobil Solar`,
    description: m
      ? 'Wärmepumpen-Installation in München: Modelle von Bosch, Viessmann, Daikin und DVI mit professioneller Planung, Montage und Inbetriebnahme. Effizient heizen, Fördermöglichkeiten nutzen und Service vom Profi sichern.'
      : 'Wärmepumpen-Installation in Augsburg: Modelle von Bosch, Viessmann, Daikin und DVI mit professioneller Planung, Montage und Inbetriebnahme. Effizient heizen, Fördermöglichkeiten nutzen und Service vom Profi sichern.',
    hero: {
      eyebrow: 'Effizient heizen, Förderung nutzen', // from the meta description
      h1: `Wärmepumpen ${city}`, // live H1 (Augsburg) has a Cyrillic „А" — fixed here
      lead: m
        ? 'Mit modernster Technologie dauerhaft Heizkosten senken und das ganze Jahr über maximalen Komfort genießen. Keine Abhängigkeit von Gas, verlässliche Einsparungen – im Neubau wie im Bestand.'
        : 'Mit modernster Technologie Heizkosten dauerhaft reduzieren und ganzjährig maximalen Komfort genießen. Unabhängigkeit von Gas und verlässliche Einsparungen – im Neubau wie im Bestand.',
      media: { id: 'S3', img: 'services/waermepumpe', w: 2560, h: 1429, pos: '56%', alt: 'Wärmepumpe vor einem modernen Einfamilienhaus' },
      facts: [FACT.google, FACT.offer, { pre: 'bis zu', num: '70', unit: ' %', label: 'Zuschuss über die KfW – je nach Voraussetzungen' }],
    },
    flow: {
      theme: 'heat', // task 3.10b: 1 kWh Strom + Umweltwärme = 3–5 kWh Wärme (live FAQ), built row by row
      eyebrow: 'So arbeitet eine Wärmepumpe', // NEU – bitte prüfen
      title: 'Aus 1 kWh Strom werden 3 bis 5 kWh Wärme', // NEU – from the live FAQ answer
      stops: [
        { id: 'luft', time: 'Schritt 1', title: 'Wärme aus der Luft', sun: 'air', text: 'Wärme aus der Umgebungsluft ist kostenlos – Brennstoffe werden überflüssig.' },
        { id: 'strom', time: 'Schritt 2', title: 'Ein Teil Strom', sun: 'power', text: 'Moderne Wärmepumpen erreichen eine Jahresarbeitszahl (JAZ) von 3 bis 5.' },
        { id: 'waerme', time: 'Schritt 3', title: 'Drei bis fünf Teile Wärme', sun: 'heat', text: 'Aus 1 kWh Strom entstehen 3 bis 5 kWh Wärme. Im Vergleich zu Öl- oder Gasheizungen können so bis zu 75 % Heizkosten eingespart werden.' },
        { id: 'solar', time: 'Mit Photovoltaik', title: 'Perfektes Zusammenspiel mit Solarenergie', sun: 'solar', text: 'Maximale Effizienz entsteht durch die Kombination von Wärmepumpe und Photovoltaik: Einen Teil des Stroms für Ihre Wärmepumpe erzeugen Sie selbst – das senkt Ihre Heizkosten zusätzlich.', list: ['Im Sommer wird überschüssige Energie im Batteriespeicher und Wärme im Pufferspeicher gespeichert.', 'Das Energiemanagement nutzt automatisch Solarstrom und günstige Tarifzeiten.', 'Jede zusätzlich erzeugte Kilowattstunde Solarstrom senkt Ihre Energiekosten und reduziert den CO₂-Ausstoß.'] },
      ], // texts from the live page + FAQ („Wie effizient arbeitet …"); step titles NEU
    },
    reasons: { title: `Ihre Vorteile mit einer Wärmepumpe${m ? ' in München' : ''}`, items: VORTEILE },
    steps: {
      eyebrow: 'So arbeiten wir', title: `3 Schritte zu Ihrer Wärmepumpe${m ? ' München' : ''}`,
      first: {
        title: 'Kontakt aufnehmen &amp; Basisdaten senden',
        text: m ? 'Füllen Sie unser kurzes Formular aus und teilen Sie uns die grundlegenden Angaben zu Ihrem Haus mit – damit können wir direkt mit der Erstprüfung beginnen.'
          : 'Füllen Sie unser kurzes Formular aus und übermitteln Sie uns die wichtigsten Eckdaten Ihres Hauses. So erhalten wir alle nötigen Informationen für eine schnelle Erstprüfung.',
        action: 'Systemberechnung starten', // NEU – one name for the quiz everywhere (live: „Machen Sie den Schnelltest")
      },
      next: m ? [
        { title: 'Analyse &amp; individuelles Angebot innerhalb von 1–2 Werktagen', text: 'Anhand Ihrer Angaben und einer präzisen Satellitenanalyse bewerten wir Ihr Objekt gründlich. Innerhalb von 1–2 Werktagen erhalten Sie ein individuelles, transparentes Angebot – inklusive Empfehlungen zu geeigneten Wärmepumpen und verfügbaren Fördermitteln.' },
        { title: 'Installation &amp; Inbetriebnahme in München', text: 'Ihre Wärmepumpe wird schlüsselfertig montiert und fachgerecht in Ihr bestehendes Heizsystem integriert. Wir erklären Ihnen, wie Sie den Energieverbrauch gezielt steuern und Kosten langfristig senken. Danach stehen wir Ihnen mit dauerhaftem Support bei allen Fragen und Serviceleistungen zur Seite.' },
      ] : [
        { title: 'Analyse &amp; individuelles Angebot innerhalb von 1–2 Werktagen', text: 'Wir prüfen Ihr Objekt anhand einer präzisen Satellitenanalyse sowie Ihrer Angaben. Innerhalb von 1–2 Werktagen erstellt unser Ingenieur ein maßgeschneidertes, transparentes Angebot und berät Sie zu passenden Wärmepumpen und Fördermöglichkeiten.' },
        { title: 'Installation &amp; Inbetriebnahme', text: 'Wir installieren Ihre Wärmepumpe schlüsselfertig, binden sie fachgerecht an Ihr Heizsystem an und zeigen Ihnen, wie Sie Energieverbrauch steuern und Kosten sparen können. Anschließend steht Ihnen unser Support dauerhaft für Fragen und Service zur Verfügung.' },
      ],
      note: m ? 'Umfang und Zeitplan der Installation richten sich nach den spezifischen Gegebenheiten Ihres Objekts. Sämtliche Details – einschließlich verbindlicher Termine und Abläufe – werden bereits im Angebot schriftlich festgehalten.'
        : 'Hinweis: Der genaue Umfang und der Zeitplan der Arbeiten richten sich nach den individuellen Gegebenheiten Ihres Hauses. Alle Details werden bereits in der Angebotsphase verbindlich im Zeit- und Ablaufplan festgehalten.',
    },
    products: {
      title: `Wärmepumpen${m ? ' in München' : ''} – Modelle und Komplettlösungen`,
      intro: [
        m ? 'Luft-Wasser-Wärmepumpen gehören in Deutschland zu den meistgenutzten und zuverlässigsten Lösungen für das effiziente Heizen von Wohngebäuden. Sie überzeugen durch hohe Energieeffizienz, unkomplizierte Installation und langfristige Betriebssicherheit.'
          : 'Luft-Wasser-Wärmepumpen sind in Deutschland die am weitesten verbreitete und erprobte Lösung für effizientes Heizen von Wohngebäuden. Sie verbinden hohe Energieeffizienz mit unkomplizierter Installation und langfristiger Betriebssicherheit.',
        'Die Viessmann Vitocal ist sowohl für Neubauten als auch für Modernisierungen ausgelegt und liefert selbst bei Frost Vorlauftemperaturen von bis zu 70 °C. Jedes Set umfasst die Wärmepumpe, einen Pufferspeicher und sämtliches Montagematerial.',
      ],
      image: { name: 'products/viessmann-wall-unit', w: 1288, h: 1800, alt: 'Wärmepumpe – Innengerät' },
      items: MODELS,
      lineup: BOSCH,
      lineupPhoto: { name: 'ambient/bosch-compress-garten', w: 770, h: 433, alt: 'Bosch Luft-Wasser-Wärmepumpe im Garten vor einem Einfamilienhaus' }, // Bosch, 770 px only
      restTitle: 'Weitere Systeme, die wir installieren', // NEU — the live models (Viessmann & Co.) under the Bosch line-up
      lineupIntro: 'Leise, effizient und förderfähig: Wir planen und installieren Luft-Wasser-Wärmepumpen von Bosch – passend zu Ihrem Haus, ob Neubau oder Altbau.', // NEU
      note: `Wir vertrauen auf führende Marken wie Bosch, Viessmann und DVI. ${MODELS_NOTE.replace('Hinweis: ', '')}`,
      cta: 'Kostenlose Beratung',
      // ---- E „Marken" (2026-11-13)
      brandsIntro: [
        `Wir planen und installieren Luft-Wasser-Wärmepumpen${m ? ' in München' : ''} von vier Herstellern: Bosch, Viessmann, Daikin und DVI – alle mit dem natürlichen Kältemittel R290.`,
        'Welches Modell zu Ihrem Haus passt, entscheiden wir gemeinsam bei der Planung.',
      ],
      brands: BRANDS,
      brandsRows: HP_ROWS,
      brandsExtra: {
        logo: 'fronius', name: 'Fronius', eyebrow: 'Ergänzung: Warmwasser mit Solarstrom', title: 'Fronius Ohmpilot',
        text: 'Der Ohmpilot ist keine Wärmepumpe: Er nutzt überschüssigen Solarstrom Ihrer Photovoltaikanlage und erwärmt damit über einen Heizstab Ihr Warmwasser.',
        facts: ['Von April bis Oktober kann so der überwiegende Warmwasserbedarf im Haushalt mit Solarstrom gedeckt werden.', 'Teil des Fronius Systems mit Wechselrichter, Speicher und Wallbox.'],
        img: { name: 'products/fronius-ohmpilot', w: 1200, h: 1050, alt: 'Fronius Ohmpilot' },
      },
      brandsGuide: {
        title: 'Welche Wärmepumpe passt zu Ihrem Haus?',
        items: [
          { when: 'Altbau mit Heizkörpern', pick: 'Bosch Compress 8800i AW', why: 'A+++ auch bei 55 °C, Vorlauf bis 75 °C' },
          { when: 'Möglichst leise im dichten Wohngebiet', pick: 'Bosch Compress 5800i AW', why: '46 dB(A) im Nachtmodus' },
          { when: 'Heizen und Kühlen mit einem Gerät', pick: 'Viessmann Vitocal 250-A', why: 'Testsieger bei Stiftung Warentest (10/2025)' },
          { when: 'Hohe Vorlauftemperatur auch bei Frost', pick: 'Daikin Altherma 4 H', why: 'bis 75 °C bei –15 °C Außentemperatur (8–14 kW)' }, // NEU – bitte prüfen
          { when: 'Wenig Platz direkt am Haus', pick: 'DVI AW-290', why: 'Außeneinheit bis zu 25 m vom Gebäude entfernt' },
        ],
      },
      // ---- 3c.4 showcase (✓ user 2026-11-17 „Bento“): the lead product is a setting (`lead`), each candidate brings its tiles.
      // Every figure from BRANDS / the datasheets above. Hotspot texts + `ask`: NEU – bitte prüfen.
      showcase: {
        eyebrow: 'Unsere Empfehlung', // NEU – bitte prüfen
        look: 'hot', models: true, // ✓ user 2026-11-17: I4 „Hotspots“, Bosch with model tabs (H2)
        lead: 'bosch-5800i', // user 2026-11-17: Bosch as lead (was Viessmann Vitocal 250-A — still selectable)
        leads: {
          'viessmann-250-a': {
            label: 'Viessmann Vitocal 250-A', brand: 'viessmann', model: 0, ask: 'Passt die Vitocal 250-A zu Ihrem Haus?',
            hotspots: [
              { x: '15%', y: '42%', title: 'Inneneinheit als Wandgerät', text: 'Eine von zwei Bauformen der Inneneinheit – platzsparend an der Wand.' },
              { x: '34%', y: '52%', title: 'Inneneinheit als Standgerät', text: 'Kompaktgerät mit integriertem Warmwasserspeicher.' },
              { x: '74%', y: '62%', title: 'Außeneinheit (Monoblock)', text: 'Natürliches Kältemittel R290 – 46–50 dB(A) außen (ErP).' },
            ],
            tiles: [
              { type: 'img', size: 'hero', img: { name: 'ambient/viessmann-vitocal-250-a-system', w: 1920, h: 1080, alt: 'Viessmann Vitocal 250-A: Inneneinheiten als Wand- und Standgerät, daneben die Außeneinheit' } },
              { type: 'badge', title: 'Testsieger 10/2025', text: 'Stiftung Warentest – GUT (2,0), Ausgabe 10/2025' },
              { type: 'num', pre: 'bis', num: '5,5', label: 'Leistungszahl (COP) bei A7/W35' },
              { type: 'img', size: 'tall', img: { name: 'ambient/viessmann-vitocal-250-a-wand', w: 1920, h: 1080, alt: 'Vitocal 250-A, Außeneinheit auf einer Bodenkonsole vor der Hauswand' } },
              { type: 'num', pre: 'bis', num: '70', unit: ' °C', label: 'Vorlauftemperatur bei –10 °C Außentemperatur' },
              { type: 'num', num: '2,1–18,5', unit: ' kW', label: 'Heizleistung' },
              { type: 'img', size: 'wide', dark: true, img: { name: 'ambient/viessmann-vitocal-250-a-innen', w: 1280, h: 853, alt: 'Blick in die Außeneinheit: zwei Ventilatoren und der Kältekreis' }, caption: 'Natürliches Kältemittel R290 – GWP 0,02' },
              { type: 'cta' },
            ],
          },
          'bosch-5800i': {
            label: 'Bosch Compress 5800i AW', brand: 'bosch', model: 1, over: 'left', ask: 'Passt die Compress 5800i AW zu Ihrem Haus?',
            hotspots: [
              { x: '38%', y: '50%', title: 'Flüsterleise', text: '46 dB(A) Schallleistung im Nachtmodus (5-kW-Variante).' },
              { x: '76%', y: '30%', title: 'Natürliches Kältemittel R290', text: 'Förderfähig – Energieeffizienzklasse A+++ (35 °C).' },
            ],
            tiles: [
              { type: 'img', size: 'hero', cut: true, pos: '92%', img: { name: 'products/bosch-compress-5800i', w: 1200, h: 874, alt: 'Bosch Compress 5800i AW, Außeneinheit' } },
              { type: 'badge', title: 'Die leiseste', text: '46 dB(A) im Nachtmodus – die leiseste Wärmepumpe von Bosch' },
              { type: 'num', num: '3,9–11,6', unit: ' kW', label: 'Heizleistung (A-7/W35)' },
              { type: 'num', num: 'A+++', label: 'Energieeffizienz bei 35 °C' },
              { type: 'num', pre: 'bis', num: '4,6', label: 'SCOP bei A7/W35' },
              { type: 'num', num: '3,88', label: 'EER bei A35/W18 – kühlt auch' },
              { type: 'img', size: 'wider', pos: '22%', img: { name: 'ambient/bosch-compress-5800i-terrasse', w: 1486, h: 836, alt: 'Bosch Compress 5800i AW vor einer Holzfassade auf der Terrasse' } },
              { type: 'cta' },
            ],
          },
        },
      },
      brandsTableNote: 'Angaben laut Hersteller (Produktseiten und Datenblätter, Stand 11/2026); Werte je nach Leistungsklasse. Änderungen vorbehalten.',
    },
    benefits: BENEFITS,
    benefitsService: serviceBenefits({ // 3b.2 variant A — items from this page's live copy
      tech: ['Jahresarbeitszahl von 3 bis 5', 'Bis zu 75 % weniger Heizkosten', 'Ideal kombiniert mit Photovoltaik und Stromspeicher', 'Keine Bindung an Gas- oder Heizölpreise', 'Weniger Wartungsaufwand, keine Schornsteinpflicht'],
      setup: ['Präzise Satellitenanalyse Ihres Objekts', 'Schlüsselfertige Montage', 'Fachgerechte Einbindung in Ihr Heizsystem', 'Unterstützung beim Förderantrag'],
      brands: 'Wärmepumpen von Bosch, Viessmann und DVI',
      warranty: 'Garantien für Wärmepumpe und Installation',
    }),
    quizIntro: `Starten Sie die kurze Systemberechnung und entdecken Sie, wie der Einsatz einer Wärmepumpe${m ? ' in München' : ''} Ihre Heizkosten nachhaltig senken kann. Beantworten Sie nur wenige Fragen und erhalten Sie eine fundierte Ersteinschätzung Ihres Einsparpotenzials sowie individuell auf Ihr Objekt abgestimmte Empfehlungen.`,
    // task 3.10b: local proof on the München page (texts from the live München FAQ)
    local: m ? {
      city: 'München', customer: 'th', lon: 11.5755, lat: 48.1374,
      eyebrow: 'Wärmepumpen in München', // NEU
      title: 'Im gesamten Münchner Raum im Einsatz',
      text: 'Unsere Monteure sind im gesamten Münchner Raum – von Schwabing bis Pasing, von Bogenhausen bis Sendling – regelmäßig im Einsatz und kennen die örtlichen Gegebenheiten. Gerade in dicht bebauten Vierteln achten wir besonders auf Schallschutz und den richtigen Aufstellort – und übernehmen, falls nötig, die Abstimmung mit der Lokalbaukommission.',
    } : null,
    kundenFirst: m ? 'th' : '',
    faq: faq(m ? 'muenchen-waermepumpen' : 'warmepumpen'),
  };
};

export const waermepumpe = page('Augsburg');
export const waermepumpeMuenchen = page('München');
