// Notstrom (new page, user 2026-11-13): backup power with the Sigen Energy Gateway + SigenStor. No live page → every text
// is NEU – bitte prüfen. Facts only from sigenergy.com/de/products/gateway (read 2026-11-13); photos = manufacturer shots
// (licence for all products Nobil sells, docs/MEDIA.md). The page's wow = the power cut, three variants (kombi page).
import { COMPANY_BENEFITS, FACT, faq, MODELS_NOTE, STEP_NOTE } from './shared.mjs';

const SHEET = 'https://www.sigenergy.com/de/products/gateway/download?product=home-sigen-energy-gateway';

// the same three moments drive all three wow variants (street, switch, timer)
const stops = [
  { id: 'netz', time: 'Normalbetrieb', title: 'Alles läuft wie gewohnt', sun: 'high', state: 'Netz verbunden', text: 'Solaranlage, SigenStor und Stromnetz versorgen Ihr Haus. Das Sigen Energy Gateway überwacht den Netzanschluss dabei rund um die Uhr.', flows: ['pv-gw', 'grid-gw', 'gw-home'] },
  { id: 'ausfall', time: 'Stromausfall', title: 'Das Netz fällt aus – Sie merken es nicht', sun: 'high', state: 'Netz getrennt – Notstrom aktiv', text: 'Das Gateway erkennt den Ausfall automatisch und versorgt Ihr Haus ohne Unterbrechung aus Solaranlage und Batterie. Licht, Heizung und Internet laufen einfach weiter – kein Flackern, kein Neustart.', list: ['0 ms Unterbrechung auf der Verbraucherseite', 'Automatische Erkennung des Netzausfalls', 'Alle Verbraucher bleiben versorgt'], flows: ['pv-gw', 'batt-gw', 'gw-home'], gridOff: true },
  { id: 'nacht', time: 'Nachts', title: 'Auch ohne Sonne versorgt', sun: 'down', state: 'Batterie versorgt das Haus', text: 'Geht die Sonne unter, übernimmt der SigenStor. Für sehr lange Ausfälle lässt sich zusätzlich ein Generator anbinden, den das Gateway per Zweidraht-Start einschaltet.', link: ['Notstrom-Beratung anfragen', '#quiz'], flows: ['batt-gw', 'gw-home'], gridOff: true },
];

export default {
  slug: 'notstrom', file: 'notstrom.html', url: '/notstrom/', name: 'Notstrom', quiz: 'battery',
  title: 'Notstrom fürs ganze Haus | Sigen Energy Gateway | Nobil Solar',
  description: 'Notstrom ohne Unterbrechung⚡ Sigen Energy Gateway schaltet in 0 ms auf Solarstrom und Batterie um ☝ Ganzes Haus abgesichert, bis 100 A ⬆ Planung, Installation und Notstrom-Test aus einer Hand',
  hero: {
    eyebrow: 'Mit dem Sigen Energy Gateway',
    h1: 'Notstrom ohne Unter&shy;brechung',
    lead: 'Fällt das Netz aus, schaltet das Sigen Energy Gateway in 0 Millisekunden auf Solarstrom und Batterie um. Ihr Haus bleibt versorgt – als wäre nichts passiert. Wir planen, installieren und testen Ihre Notstromlösung schlüsselfertig.',
    media: { id: 'S7', img: 'services/notstrom', w: 2560, h: 1253, pos: '64%', alt: 'Einfamilienhaus mit Photovoltaik bei Gewitter in der Nacht – die Fenster sind hell erleuchtet' },
    facts: [FACT.google, { num: '0', unit: ' ms', label: 'Unterbrechung beim Umschalten' }, { num: '24/7', label: 'Ausfallschutz' }],
  },
  flow: {
    theme: 'street', // ✓ user 2026-11-13: A „Straße“ (kombi keeps B „Schalter“ + C „Stoppuhr“)
    eyebrow: 'Stromausfall in der Nachbarschaft',
    title: 'Wenn überall das Licht ausgeht, bleibt es bei Ihnen an',
    intro: 'Dank des patentierten Leistungssteuerungs-Algorithmus von Sigenergy erfolgt der Wechsel auf Solarstrom und Batterie mit 0 ms Unterbrechung auf der Verbraucherseite.',
    stops,
  },
  // variant C „Stoppuhr": two moments only — the comparison runs when the power goes
  timerStops: [
    { ...stops[0], text: 'Beide Häuser hängen am Netz. Der Unterschied zeigt sich erst, wenn es ausfällt.' },
    { ...stops[1], title: 'Umschalten ohne Neustart', text: 'Herkömmliche Ersatzstrom-Lösungen brauchen zum Umschalten oft Sekunden: Das Licht flackert, Router und Computer starten neu. Mit dem Sigen Energy Gateway gibt es keine Unterbrechung.', list: null },
  ],
  reasons: {
    eyebrow: 'Sigen Energy Gateway',
    title: 'Die Notstromlösung für das ganze Haus',
    intro: 'In Kombination mit dem Energiespeicher SigenStor sorgt das Gateway für intelligentes Energiemanagement und die Überwachung Ihres Netzanschlusses.',
    items: [
      { title: 'Das ganze Haus abgesichert', text: 'Kein Notstromkreis nur für einzelne Steckdosen: Netzanschluss und Backup-Port sind für bis zu 100 A ausgelegt. So bleiben bei einem Stromausfall alle Verbraucher versorgt.' },
      { title: 'Sicher und intelligent', text: 'Ein Rückstromschutz von 350 ms und ein datengesteuerter Mechanismus zur Risikoprävention schützen Ihr System. Energiefluss und Status sehen und steuern Sie in der mySigen App.' },
      { title: 'Verbraucher smart steuern', text: 'Mit Smart Load planen Sie Ein- und Ausschaltzeiten – etwa das Laden des E-Autos zum günstigen Nachttarif – oder wählen die Stromquelle: Die Poolheizung läuft dann nur mit PV-Überschuss.' },
    ],
  },
  // photo-led details (manufacturer shots, licensed)
  features: {
    title: 'Durchdacht bis ins Detail',
    items: [
      { img: { name: 'ambient/sigen-gateway-leise', w: 960, h: 640, alt: 'Sigen Energy Gateway an der Wand neben einem Kinderzimmer, ein Kind schläft' }, title: 'Leise im Betrieb', text: 'Das Gateway arbeitet sehr leise und fügt sich in moderne Wohnräume ein – auch in der Nähe von Schlaf- und Wohnzimmern.' },
      { img: { name: 'ambient/sigen-gateway-wand', w: 960, h: 640, alt: 'Sigen Energy Gateway und SigenStor an der Wand einer Küche, Detail der hinteren Kabeleinführung' }, title: 'Kompakt und hoch integriert', text: 'Zusätzliche Verteilerkästen oder Zähler sind nicht nötig. Beim Gateway HomePro einphasig verschwinden die Kabel dank hinterer Kabeleinführung in der Wand.' },
      { img: { name: 'ambient/sigen-gateway-generator', w: 960, h: 640, alt: 'SigenStor, Sigen Energy Gateway und ein Generator an einer Hauswand am Abend' }, title: 'Mehr Notstrom mit Generator', text: 'Für lange Ausfälle lässt sich ein Generator anbinden. Das Gateway startet ihn per Zweidraht-Start, Sie steuern und überwachen ihn in Echtzeit aus der App.' },
    ],
  },
  steps: {
    eyebrow: 'So arbeiten wir', title: '3 Schritte zu Ihrer Notstromlösung',
    first: { title: 'Unverbindliche Anfrage stellen', text: 'Füllen Sie unser kurzes Formular aus. Ihre Angaben zu Haus, PV-Anlage und Stromverbrauch sind die Grundlage für die passende Notstromlösung.', action: 'Systemberechnung starten' },
    next: [
      { title: 'Planung &amp; Angebot innerhalb von 1–2 Werktagen', text: 'Wir prüfen Ihren Hausanschluss, wählen das passende Gateway-Modell und die Speichergröße und erstellen ein transparentes Angebot.' },
      { title: 'Installation &amp; Notstrom-Test', text: 'Wir installieren Gateway und SigenStor schlüsselfertig, richten die mySigen App ein und testen den Notstrombetrieb live bei der Übergabe.' },
    ],
    note: STEP_NOTE,
  },
  products: {
    title: 'Gateway und Speicher aus einem System',
    lineupIntro: 'Das Sigen Energy Gateway arbeitet mit dem Energiespeicher SigenStor zusammen – beide von Sigenergy, aufeinander abgestimmt und gemeinsam in der mySigen App.',
    lineup: [
      { brand: 'Sigenergy · Sigen Energy Gateway', name: 'Die Notstrom-Zentrale', img: { name: 'products/sigen-energy-gateway', w: 1200, h: 1200, alt: 'Sigen Energy Gateway' }, pre: 'bis', num: '30', unit: ' kW', label: 'Nenn-Wechselstromleistung', facts: ['Erkennt Netzausfälle automatisch und schaltet mit 0 ms Unterbrechung um.', 'Ein- und dreiphasig, für bis zu 2 SigenStor.'] },
      { brand: 'Sigenergy · SigenStor', name: 'Der Energiespeicher', img: { name: 'products/sigenstor', w: 1200, h: 1200, alt: 'Sigenergy SigenStor Energiespeicher' }, pre: 'bis', num: '108,48', unit: ' kWh', label: 'Speicherkapazität mit Gateway HomePro', facts: ['Speichert Ihren Solarstrom und versorgt das Haus im Notstrombetrieb.', 'Modular aufgebaut – die Kapazität wächst mit Ihrem Bedarf.'] },
    ],
    // ---- 3c showcase (✓ user 2026-11-17): the Gateway as lead, SigenStor as a band. Figures from the line-up above (sigenergy.com);
    // badge, captions, `ask`, profiles: NEU – bitte prüfen. Q40: does Nobil sell Sigenergy?
    showcase: {
      eyebrow: 'Unsere Empfehlung', // NEU – bitte prüfen
      look: 'light', // not I2: the power-cut street is the page's dark band
      intro: ['Das Sigen Energy Gateway arbeitet mit dem Energiespeicher SigenStor zusammen – beide von Sigenergy, aufeinander abgestimmt und gemeinsam in der mySigen App.'],
      lead: 'sigen-gateway',
      brands: [
        { id: 'sigen-gateway', logo: 'sigenergy', name: 'Sigenergy', tech: 'Notstrom-Zentrale · ein- und dreiphasig', profile: 'Die Notstrom-Zentrale',
          facts: ['Erkennt Netzausfälle automatisch und schaltet mit 0 ms Unterbrechung um.', 'Ein- und dreiphasig, für bis zu 2 SigenStor.'],
          models: [{ name: 'Sigen Energy Gateway', short: 'Notstrom', img: { name: 'products/sigen-energy-gateway', w: 1200, h: 1200, alt: 'Sigen Energy Gateway' }, figure: { pre: 'bis', num: '30', unit: ' kW', label: 'Nenn-Wechselstromleistung' }, sheet: SHEET }] },
        { id: 'sigenstor', logo: 'sigenergy', name: 'Sigenergy', tech: 'Energiespeicher · modular', profile: 'Der Energiespeicher',
          facts: ['Speichert Ihren Solarstrom und versorgt das Haus im Notstrombetrieb.', 'Modular aufgebaut – die Kapazität wächst mit Ihrem Bedarf.'],
          models: [{ name: 'SigenStor', short: 'Speicher', img: { name: 'products/sigenstor', w: 1200, h: 1200, alt: 'Sigenergy SigenStor Energiespeicher' }, figure: { pre: 'bis', num: '108,48', unit: ' kWh', label: 'Speicherkapazität mit Gateway HomePro' } }] },
      ],
      leads: {
        'sigen-gateway': {
          label: 'Sigen Energy Gateway', brand: 'sigen-gateway', model: 0, over: 'left', ask: 'Bleibt Ihr Haus beim nächsten Stromausfall versorgt?',
          tiles: [
            { type: 'img', size: 'hero', cut: true, pos: '85%', img: { name: 'products/sigen-energy-gateway', w: 1200, h: 1200, alt: 'Sigen Energy Gateway' } },
            { type: 'badge', title: '0 ms', text: 'Unterbrechung beim Umschalten auf Notstrom' },
            { type: 'num', pre: 'bis', num: '30', unit: ' kW', label: 'Nenn-Wechselstromleistung' },
            { type: 'num', pre: 'bis', num: '2', label: 'SigenStor an einem Gateway' }, // Q49 ✓ user 2026-11-19: no ambient photos here (they follow in „Durchdacht bis ins Detail“); 108,48 kWh is the SigenStor band's figure
            { type: 'cta' },
          ],
        },
      },
    },
    lineupOnly: true,
    note: MODELS_NOTE,
    cta: 'Kostenlose Beratung',
  },
  // all residential models of sigenergy.com/de/products/gateway („Es gibt immer eine Lösung …")
  models: {
    title: 'Welches Gateway passt zu Ihrem Haus?',
    intro: 'Alle Modelle des Sigen Energy Gateway – wir wählen das passende nach Ihrem Hausanschluss und der gewünschten Speichergröße.', // NEU – bitte prüfen
    cols: ['Gateway Home', 'Gateway Home', 'Gateway HomePro', 'Gateway HomePro (SP-F)', 'Gateway HomePro'], // „Sigen“ is in the intro; shorter heads fit phones (review 2026-11-19)
    rows: [
      ['Anschluss', 'Einphasig', 'Dreiphasig', 'Einphasig', 'Einphasig', 'Dreiphasig'],
      ['SigenStor', 'bis zu 1', 'bis zu 1', 'bis zu 2*', 'bis zu 2', 'bis zu 1'],
      ['Nennleistung (AC)', '12 kW', '30 kW', '12 kW', '22 kW', '30 kW'],
      ['Max. Speicher', '54,24 kWh', '54,24 kWh', '108,48 kWh', '108,48 kWh', '54,24 kWh'],
      ['Smart Load', '–', '–', '12 kW', '12 kW', '30 kW'],
      ['Maße B / H / T (mm)', '400 / 590 / 161', '400 / 590 / 161', '450 / 610 / 197', '450 / 695 / 177', '450 / 695 / 163'],
    ],
    note: '* Die Gesamtleistung darf 12 kW nicht überschreiten. Alle Angaben: Herstellerangaben von Sigenergy.',
    sheet: SHEET,
  },
  benefits: COMPANY_BENEFITS,
  quizIntro: 'Starten Sie unsere kurze Systemberechnung – wir prüfen, welche Notstromlösung zu Ihrem Haus, Ihrer PV-Anlage und Ihrem Speicher passt.',
  faq: faq('notstrom'),
};
