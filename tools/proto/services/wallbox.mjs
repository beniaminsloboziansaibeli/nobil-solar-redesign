// Wallbox (task 3.10; redesign 2026-11-15, user): general copy instead of model descriptions, one product photo (Fronius).
// Order: hero → Steckdose vs. Wallbox (new) → energy flow (wow) → one photo + Worauf es ankommt (new) → installation → …
// Copy from docs/content/wallbox.md (live) + faq-wallbox.json unless marked NEU. The previous version: wallbox-v1.mjs.
import { BENEFITS, serviceBenefits, FACT, faq, STEP_NOTE } from './shared.mjs';

export default {
  slug: 'wallbox', file: 'wallbox.html', url: '/wallbox/', name: 'Wallbox', quiz: 'wallbox',
  title: 'Wallbox Installation Augsburg: Kosten &amp; Installation 11/22 kW | Nobil Solar',
  description: 'Auswahl und Einbau der Wallbox in Augsburg inkl. Schutztechnik, Netzprüfung und smarter Steuerung. Transparente Installationskosten, schnelle Termine und zuverlässige Umsetzung.',
  hero: {
    eyebrow: 'Laden mit eigener Sonnenenergie', // NEU – bitte prüfen
    h1: 'Wallbox',
    lead: 'Laden Sie Ihr Elektroauto zuhause schnell, sicher und möglichst mit eigenem Solarstrom. Wir beraten herstellerunabhängig, melden die Wallbox beim Netzbetreiber an und installieren sie fachgerecht.', // NEU – bitte prüfen
    media: { id: 'S5', img: 'services/wallbox', w: 2560, h: 1445, pos: '66%', alt: 'Elektroauto im Carport neben einer Wallbox an der Hauswand' },
    facts: [FACT.google, FACT.offer, { num: '11', unit: ' / 22 kW', label: 'Ladeleistung' }],
  },
  // NEU – bitte prüfen: charging powers from the FAQ (2,3 kW Steckdose, 11 kW typisch, 22 kW); times = arithmetic, footnoted
  compare: {
    eyebrow: 'Steckdose oder Wallbox?',
    title: 'Bis zu 5-mal schneller laden',
    intro: 'Eine Haushaltssteckdose ist nicht für stundenlange Dauerlast gebaut. Eine Wallbox lädt deutlich schneller, schont Ihre Hausinstallation und bringt die nötigen Schutzfunktionen gleich mit.',
    unit: 'Strom für 100 km Reichweite',
    rows: [
      { name: 'Haushaltssteckdose', kw: 2.3, kwLabel: '2,3 kW', time: 'ca. 9 Std.', note: 'Nur als Notlösung' },
      { name: 'Wallbox 11 kW', kw: 11, kwLabel: '11 kW', time: 'ca. 1 Std. 50 Min.', note: 'Ideal für die meisten Haushalte', best: true },
      { name: 'Wallbox 22 kW', kw: 22, kwLabel: '22 kW', time: 'ca. 55 Min.', note: 'Wenn Fahrzeug und Hausanschluss es zulassen' },
    ],
    footnote: 'Rechenbeispiel bei 20 kWh Verbrauch je 100 km, ohne Ladeverluste. Die tatsächliche Ladezeit hängt vom Bordlader Ihres Fahrzeugs und vom Hausanschluss ab.',
  },
  flow: {
    theme: 'charge', // task 3.10b: sun → wallbox → car; the car's charge per stop is illustrative
    eyebrow: 'Ihr Auto fährt mit Sonne', // NEU – bitte prüfen
    title: 'Laden mit eigenem Solarstrom',
    intro: 'Mit einer PV-Anlage wird die Wallbox zur günstigsten Tankstelle: Sie lädt Ihr Auto bevorzugt dann, wenn Ihr Dach mehr Strom erzeugt, als das Haus gerade braucht.', // NEU – bitte prüfen
    stops: [
      { id: 'mittag', time: 'Mittags', title: 'Solares Laden', sun: 'high', level: 70, state: 'Lädt mit Solarstrom', text: 'Dank nahtloser Integration in Ihre Solaranlage und Ihren Speicher wird überschüssige Solarenergie direkt zum Laden genutzt.', flows: ['pv-car', 'wb-car'] },
      { id: 'nachmittag', time: 'Nachmittags', title: 'Günstige Tarife', sun: 'low', level: 85, state: 'Lädt zum günstigen Tarif', text: 'Das intelligente Energiemanagement stimmt die Ladezeiten automatisch auf günstige Tarife ab.', flows: ['grid-car', 'wb-car'] },
      { id: 'abend', time: 'Abends', title: 'Sicher und komfortabel', sun: 'down', level: 100, state: 'Voll geladen', text: 'Zugangsschutz und App-Monitoring sorgen für Komfort und zuverlässigen Schutz beim Laden.', flows: [] },
    ], // stop titles NEU; texts = the live paragraph, split (last one without model features)
  },
  // one product photo only (user 2026-11-15) — the text stays general, the photo is captioned as an example
  spotlight: {
    eyebrow: 'Die passende Wallbox',
    title: 'Worauf es bei einer Wallbox ankommt',
    intro: 'Welche Wallbox die richtige ist, hängt von Ihrem Fahrzeug, Ihrem Hausanschluss und Ihrer PV-Anlage ab. Wir beraten Sie herstellerunabhängig und achten auf diese Punkte:', // NEU – bitte prüfen
    img: { name: 'products/fronius-wattpilot-flex', w: 1200, h: 1200, alt: 'Wallbox von Fronius' },
    caption: 'Beispiel: Fronius Wattpilot Flex',
    // user 2026-11-19 (market report, scope „mittel“): the photo's product named with three facts — fronius.com (AT) Wattpilot Flex page
    product: {
      name: 'Fronius Wattpilot Flex',
      facts: ['11 oder 22 kW Ladeleistung', 'Lädt mit PV-Überschuss ab 1,38 kW – schaltet automatisch zwischen 1 und 3 Phasen um', 'German Design Award 2025'],
    },
    items: [ // from the FAQ „Wie wähle ich die passende Ladeleistung …" — NEU – bitte prüfen
      { title: 'Ladeleistung', text: '11 kW reichen für die meisten Haushalte. 22 kW lohnen sich, wenn Ihr Fahrzeug diese Leistung unterstützt.' },
      { title: 'Kabel oder Steckdose', text: 'Ein fest angeschlagenes Ladekabel für den Alltag oder eine Typ-2-Steckdose für Ihr eigenes Kabel.' },
      { title: 'Laden mit Solarstrom', text: 'Die Wallbox nutzt den PV-Überschuss und lädt Ihr Auto möglichst mit eigenem Strom.' },
      { title: 'Smart und sicher', text: 'App-Steuerung, Zugangsschutz und Lastmanagement für Haus und Netz.' },
      { title: 'Für draußen gemacht', text: 'Ein wetterfestes Gehäuse für Carport, Garage oder Hauswand.' },
    ],
    brands: 'Wir installieren Wallboxen führender Hersteller wie Fronius, SolaX, go-e, EVBox oder Mennekes.',
    cta: 'Kostenlose Beratung',
  },
  reasons: { // NEU – bitte prüfen: what the installation includes (Anmeldung/Genehmigung from the FAQ)
    eyebrow: 'Installation aus einer Hand',
    title: 'Was zur Installation gehört',
    items: [
      { title: 'Vor-Ort-Check', text: 'Wir prüfen Hausanschluss, Leistungsreserven und Zählerschrank und planen mit Ihnen den besten Platz für die Wallbox.' },
      { title: 'Anmeldung beim Netzbetreiber', text: 'Wallboxen bis 11 kW sind anmeldepflichtig, 22-kW-Wallboxen genehmigungspflichtig. Beides übernehmen wir für Sie.' },
      { title: 'Fachgerechte Montage', text: 'Eigene Zuleitung, passende Absicherung und Fehlerstromschutz – ausgeführt von unseren Elektrofachkräften.' },
      { title: 'Einbindung und Einweisung', text: 'Wir verbinden die Wallbox mit PV-Anlage, Speicher und Energiemanagement und zeigen Ihnen die App.' },
    ],
  },
  steps: {
    eyebrow: 'So arbeiten wir', title: '3 Schritte zur eigenen Wallbox',
    first: { title: 'Daten eingeben', text: 'Geben Sie die Eckdaten Ihrer PV-Anlage oder Ihres Ladebedarfs für das Elektroauto an. Diese Informationen bilden die Grundlage für die Analyse und die Auswahl der passenden Wallbox-Lösung.', action: 'Systemberechnung starten' }, // action NEU
    next: [
      { title: 'Beratung &amp; Angebot innerhalb von 1–2 Werktagen', text: 'Unser Fachberater prüft Ihre Angaben, bewertet Netzanschluss und elektrische Infrastruktur und wählt die optimale Lösung (ein- oder dreiphasig, V2H-ready). Innerhalb von 1–2 Werktagen erhalten Sie ein transparentes, maßgeschneidertes Angebot.' },
      { title: 'Installation &amp; Inbetriebnahme', text: 'Wir installieren Ihre Wallbox fachgerecht, binden sie nahtlos in Ihre PV-Anlage oder Ihren Stromspeicher ein und zeigen Ihnen, wie Sie Ihr Lademanagement komfortabel steuern.' },
    ],
    note: STEP_NOTE,
  },
  benefits: BENEFITS,
  benefitsService: serviceBenefits({ // 3b.2 variant A — kombi page only
    tech: ['11 oder 22 kW Ladeleistung', 'Solares Laden mit überschüssigem PV-Strom', 'Lastmanagement für mehrere Ladepunkte', 'Zugangsschutz', 'Ladeverläufe und Statistiken in der App'],
    setup: ['Prüfung von Netzanschluss und Elektroinstallation', 'Ein- oder dreiphasig, V2H-ready', 'Einbindung in PV-Anlage oder Stromspeicher', 'Fachgerechte Installation'],
    brands: 'Wallboxen führender Hersteller',
    warranty: 'Garantien für Wallbox und Installation',
  }),
  quizIntro: 'Starten Sie unsere kurze Systemberechnung und erhalten Sie eine individuelle Kalkulation – der einfachste Weg, Ihr Photovoltaik-Eigenverbrauchspotenzial zu optimieren und Ihre Energiekosten nachhaltig zu senken.',
  faq: faq('wallbox'),
};
