// Energiemanagement (task 3.10) — copy from docs/content/energiemanagement.md (live) unless marked NEU.
// No product line-up on the live page → no Produkte section; the three „how it works" blocks are the Gründe.
import { BENEFITS, serviceBenefits, FACT, faq, MODELS_NOTE } from './shared.mjs';

export default {
  slug: 'energiemanagement', file: 'energiemanagement.html', url: '/energiemanagement/', name: 'Energiemanagement', quiz: 'management',
  title: 'Energiemanagement Augsburg (HEMS) | PV-Überschuss smart nutzen | Nobil Solar',
  description: 'Energiemanagement optimiert Verbrauch und Erzeugung⚡ Mehr Eigenstrom → weniger Netzbezug ☝ Intelligente Steuerung für Anlage, Speicherlösung, Heizung und Ladestation ⬆ Mit Auswertung und klaren Daten',
  hero: {
    eyebrow: 'PV-Überschuss smart nutzen', // from the title
    h1: 'Energie&shy;management', // soft hyphen: breaks as Energie-management in the 12ch hero column
    lead: 'Maximieren Sie Ihren Eigenverbrauch, senken Sie dauerhaft Ihre Kosten und steuern Sie Photovoltaik, Speicher, Wärmepumpe und Wallbox zentral über eine intelligente Plattform – für maximale Unabhängigkeit und Komfort.',
    media: { id: 'S6', img: 'services/energiemanagement', w: 2528, h: 1696, pos: '36%', alt: 'Smartphone mit Energiemanagement-App: Energiefluss zwischen Photovoltaik, Speicher, Haus, Wallbox und Netz' },
    facts: [FACT.google, FACT.offer, { pre: 'bis zu', num: '15', unit: ' %', label: 'Strom sparen' }], // = Home service card
  },
  flow: {
    theme: 'hub', // task 3.10b: SMARTFOX in the middle (was Nobil.Pro, user 2026-11-19), the parts around it
    eyebrow: 'Rund um die Uhr gesteuert', // NEU – bitte prüfen
    title: 'Intelligentes Energiemanagement für höchste Effizienz',
    intro: 'Unser System überwacht in Echtzeit Erzeugung, Speicherung und Verbrauch. Auf dieser Basis werden Lade- und Verbrauchsprozesse automatisiert optimiert: Ziel ist es, den Eigenverbrauch Ihres Solarstroms zu maximieren, den Netzbezug zu minimieren und Ihre Energiekosten nachhaltig zu senken.',
    stops: [
      { id: 'mittag', time: 'Tagsüber', title: 'Solarstrom zuerst', sun: 'high', text: 'Tagsüber versorgt der Energiemanager Haus und Ladepunkt Ihres Elektroautos direkt mit Solarstrom.', state: 'Solarstrom wird verteilt', flows: ['pv-in', 'batt-out', 'hp-out', 'car-out'] },
      { id: 'abend', time: 'Nachts', title: 'Aus dem Speicher', sun: 'down', text: 'Nachts nutzt er den Batteriespeicher.', state: 'Speicher versorgt das Haus', flows: ['batt-in'] },
      { id: 'notstrom', time: 'Stromausfall', title: 'Solar-Notstrom', sun: 'down', text: 'Bei Stromausfällen stellt er automatisch Solar-Notstrom bereit; auf Wunsch ist das System V2H-fähig – so kann die Batterie Ihres Elektrofahrzeugs Energie zurück ins Haus einspeisen.', state: 'Netz getrennt – Notstrom aktiv', flows: ['batt-in', 'car-in'], gridOff: true },
    ], // texts = the live paragraph, split; titles NEU
  },
  reasons: {
    title: 'Das Herzstück Ihres Energiesystems',
    items: [
      { title: 'Alles verbunden', text: 'Unser Energiemanagement-System verknüpft Photovoltaikanlage, Batteriespeicher, Wärmepumpe und Wallbox zu einem perfekt abgestimmten Gesamtsystem. Es nutzt Echtzeitdaten, um Erzeugung, Speicherung und Verbrauch automatisch zu optimieren.' },
      { title: 'So wird Ihre Energie smart gesteuert', text: 'Das System erfasst kontinuierlich alle Energieflüsse in Ihrem Zuhause, analysiert Verbrauchsprofile und Tarife und entscheidet automatisch, wann Energie gespeichert, direkt genutzt oder kostengünstig aus dem Netz bezogen wird. Über die intuitive App behalten Sie jederzeit den Überblick.' },
      { title: 'Betriebsmodi &amp; smarte Steuerung', text: 'Ob maximale Autarkie, Kostenoptimierung oder Notstromversorgung – das System priorisiert automatisch Solarstrom, Batteriespeicher, Wärmepumpe und Wallbox. So werden Energieflüsse, Lastspitzen und Tarife optimal gesteuert.' },
    ], // live texts shortened to one paragraph each; first title NEU
  },
  steps: {
    eyebrow: 'So arbeiten wir', title: '3 Schritte zu Ihrem Energiemanagement', // NEU (live: „… zu Ihrer eigenen Solaranlage" — PV copy)
    first: { title: 'Daten übermitteln', text: 'Füllen Sie unser kurzes Formular aus. So erfassen wir Ihren aktuellen Energieverbrauch und legen die Grundlage für eine präzise Analyse der möglichen Einsparungen durch intelligentes Energiemanagement.', action: 'Systemberechnung starten' }, // action NEU
    next: [
      { title: 'Planung &amp; individuelles Konzept innerhalb von 1–2 Werktagen', text: 'Unser Fachberater erstellt auf Basis Ihrer Daten ein maßgeschneidertes Konzept: Integration von PV-Strom, Speicher, Wärmepumpe und Wallbox zu einem abgestimmten Gesamtsystem. Innerhalb von 1–2 Werktagen erhalten Sie Ihren individuellen Plan.' },
      { title: 'Installation &amp; Steuerung', text: 'Wir implementieren die Smart-Controller, richten die automatische Energieverteilung ein und zeigen Ihnen, wie Sie Ihr System komfortabel über die App steuern – für maximale Effizienz und volle Kontrolle.' },
    ],
  },
  // line-up D „Modellreihe" (2026-10-25): Fronius components behind the energy management — photos + copy from
  // fronius.com/…/solar-komplettpaket (cleared, user). Section title, intro and names: NEU – bitte prüfen.
  products: {
    title: 'Die Komponenten dahinter',
    lineupIntro: 'Wechselrichter, Notstrom und Warmwasser aus einer Hand: Mit Komponenten von Fronius steuert Ihr Energiemanagement jede Kilowattstunde dorthin, wo sie am meisten bringt.',
    lineup: [
      { brand: 'Fronius · GEN24 / GEN24 Plus', name: 'Hybrid-Wechselrichter', img: { name: 'products/fronius-gen24', w: 1200, h: 1200, alt: 'Fronius GEN24 Hybrid-Wechselrichter' }, facts: ['Das Herz Ihrer PV-Anlage – flexibel und batteriefähig.', 'Ideal für eine effiziente, unabhängige Energieversorgung Ihres Hauses.'] },
      { brand: 'Fronius · Backup Controller & Switch', name: 'Notstrom für alle Fälle', img: { name: 'products/fronius-backup-controller', w: 1200, h: 1200, alt: 'Fronius Backup Controller und Backup Switch' }, facts: ['Full Backup: Notstrombetrieb automatisch oder manuell aktivieren.', 'Ihr Haus bleibt bei einem Stromausfall versorgt.'] },
      { brand: 'Fronius · Ohmpilot', name: 'Warmwasser mit PV-Überschuss', img: { name: 'products/fronius-ohmpilot', w: 1200, h: 1050, alt: 'Fronius Ohmpilot' }, facts: ['Überschüssige Sonnenenergie für warmes Wasser nutzen.', 'Weniger Netzbezug, mehr Eigenverbrauch – und spürbar sparen.'] },
    ],
    lineupOnly: true,
    note: MODELS_NOTE,
    cta: 'Kostenlose Beratung',
  },
  // 2026-11-19 SMARTFOX redesign (market report §3.4, step 6) — variants on energiemanagement-kombi.html, renderer tools/proto/ems.mjs.
  // All copy NEU – bitte prüfen. SMARTFOX facts: smartfox.at (Pro 3, Stromtarif, Monitoring pages, 2026-11-19);
  // § 14a facts: bundesnetzagentur.de SteuerbareVBE + swm-infrastruktur.de (2026-11-19) — sources in docs/MARKET-PRODUCTS.md §3.4.
  ems: {
    levers: {
      eyebrow: 'So sparen Sie',
      title: 'Drei Wege, wie Ihr Energiemanager Geld spart',
      intro: 'Photovoltaik, Speicher, Wärmepumpe und Wallbox sparen jeweils für sich. Richtig viel bringt es, wenn ein Gerät entscheidet, wer wann Strom bekommt.',
      items: [
        { key: 'sun', title: 'Solarstrom selbst nutzen', text: 'Scheint die Sonne, schickt der Energiemanager den Überschuss zuerst ins Haus: in das Elektroauto, den Speicher, die Wärmepumpe und das Warmwasser – statt ihn für wenig Geld ins Netz einzuspeisen.', uses: ['Wallbox', 'Speicher', 'Wärmepumpe', 'Heizstab'] },
        { key: 'price', title: 'Günstig laden mit dynamischem Tarif', text: 'Bei einem dynamischen Stromtarif ändert sich der Preis jede Stunde. Der Energiemanager kennt die Preise für die nächsten 24 Stunden und lädt in der günstigsten Stunde Ihres Zeitfensters.', uses: ['Elektroauto', 'Speicher'] },
        { key: 'grid', title: 'Weniger Netzentgelt nach § 14a', text: 'Wärmepumpe und Wallbox gelten als steuerbare Verbrauchseinrichtungen. Der Netzbetreiber darf sie bei Überlastung kurz drosseln – dafür zahlen Sie dauerhaft weniger Netzentgelt.', uses: ['Wärmepumpe', 'Wallbox'] },
      ],
    },
    p14a: {
      eyebrow: '§ 14a EnWG einfach erklärt',
      title: 'Kurz gedrosselt, dauerhaft günstiger',
      intro: 'Seit 1. Januar 2024 gilt: Neue Wärmepumpen, private Wallboxen, Klimaanlagen und Stromspeicher mit mehr als 4,2 kW Anschlussleistung sind steuerbar. Droht das örtliche Stromnetz zu überlasten, darf der Netzbetreiber ihren Strombezug drosseln.',
      bar: { full: 11, min: 4.2, fullLabel: 'Wallbox, normal', minLabel: 'Bei Netzengpass', note: 'Nie ganz aus: Mindestens 4,2 kW stehen immer zur Verfügung – und gedrosselt wird nur, solange der Engpass besteht.' },
      modules: [
        { tag: 'Modul 1', title: 'Pauschale Reduzierung', text: 'Ein fester Betrag weniger Netzentgelt im Jahr. Die Höhe legt Ihr Netzbetreiber fest – laut Bundesnetzagentur je nach Netzgebiet 110 bis 190 € im Jahr (Stand 2023).' },
        { tag: 'Modul 3', title: 'Zeitvariables Netzentgelt', text: 'Seit April 2025 zusätzlich zu Modul 1 wählbar: In Zeiten mit wenig Netzlast zahlen Sie ein niedrigeres Netzentgelt – ideal, wenn Ihr Energiemanager Auto und Speicher dann lädt. Voraussetzung: ein intelligentes Messsystem (Smart Meter).' },
      ],
      more: 'Außerdem gibt es Modul 2: 60 % weniger Arbeitspreis beim Netzentgelt, mit separatem Zähler.',
      local: 'Ihr Netzbetreiber: LEW Verteilnetz (Augsburg) oder SWM Infrastruktur (München).', // owners 2026-11-20: no statement on who registers / smart meter / Steuerbox
      source: 'Quellen: Bundesnetzagentur, SWM Infrastruktur (Stand 11/2026). Beträge und Zeitfenster veröffentlicht Ihr Netzbetreiber.',
    },
    product: {
      eyebrow: 'Unser Energiemanager',
      brand: 'SMARTFOX · Pro 3', // owners 2026-11-20: SMARTFOX facts from smartfox.at/produkte/smartfox-pro/
      title: 'SMARTFOX – das Gehirn Ihres Energiesystems',
      intro: 'Wir setzen auf den Energiemanager von SMARTFOX. Er misst, was Ihr Haus erzeugt und verbraucht, und steuert Ihre Geräte – unabhängig vom Hersteller.',
      img: { name: 'products/smartfox-pro-3', w: 1600, h: 1064, pos: '48% 70%', alt: 'SMARTFOX Pro 3 Energiemanager mit Anschlussklemmen auf einem Holztisch' }, // smartfox.at (licensed, user 2026-11-19)
      // facts: smartfox.at/produkte/smartfox-pro/ (owners 2026-11-20) + the Stromtarif / Monitoring pages — NEU – bitte prüfen
      facts: [
        'Steuert Wärmepumpe, Heizstab, Wallbox und Batteriespeicher – herstellerunabhängig, über Modbus TCP, CAN, RS485 oder potenzialfreie Kontakte',
        'Bis zu fünf Ladepunkte, mit Phasenumschaltung',
        'Dynamischer Stromtarif: Strom aus dem Netz erst zur günstigsten Stunde',
        'Schnittstellen bereits gerüstet für Abregelbefehle der Netzbetreiber (z. B. § 14a)',
        'Keine Lizenz- oder Abogebühren, Steuerung ohne Cloud – Daten auf dem Gerät und auf einem österreichischen Server',
        'Kostenlose App und Webportal: Live-Ansicht, Eigenverbrauch und Autarkiegrad',
      ],
      source: 'Herstellerangaben SMARTFOX (smartfox.at).',
      cta: 'Kostenlose Beratung',
    },
    // B „Tagesablauf": schematic day (24 h). Levels 0–5 are illustrative shapes, no real prices (label says so).
    day: {
      eyebrow: 'Ein Tag mit Energiemanagement',
      title: 'Wer wann Strom bekommt',
      intro: 'So verteilt der Energiemanager an einem sonnigen Tag mit dynamischem Stromtarif. Schematisch – Ihre Werte hängen von Anlage, Tarif und Verbrauch ab.',
      sun: [0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 5, 5, 4, 3, 2, 1, 0, 0, 0, 0, 0, 0],
      price: [2, 1, 1, 1, 1, 2, 3, 4, 5, 4, 3, 2, 1, 1, 2, 3, 4, 5, 5, 5, 4, 3, 3, 2],
      rows: [
        { label: 'Elektroauto', runs: [[2, 5, 'grid'], [11, 15, 'sun']] },
        { label: 'Speicher', runs: [[9, 15, 'sun'], [17, 23, 'out']] },
        { label: 'Wärmepumpe', runs: [[11, 17, 'sun']] },
        { label: 'Warmwasser (Heizstab)', runs: [[13, 16, 'sun']] },
      ],
      legend: [['sun', 'lädt mit Solarstrom'], ['grid', 'lädt zur günstigsten Stunde'], ['out', 'Speicher versorgt das Haus']],
      moments: [
        { time: 'Nachts', text: 'Reicht der Solarstrom von gestern nicht, lädt das Auto in der günstigsten Stunde Ihres Zeitfensters.' },
        { time: 'Mittags', text: 'Der Überschuss vom Dach geht in Auto, Speicher, Wärmepumpe und Warmwasser.' },
        { time: 'Abends', text: 'Wenn Strom teuer ist, versorgt der Speicher das Haus.' },
      ],
    },
  },
  benefits: BENEFITS,
  benefitsService: serviceBenefits({ // 3b.2 variant A — items from this page's live copy
    tech: ['PV, Speicher, Wärmepumpe und Wallbox in einem System', 'Echtzeit-Überwachung von Erzeugung, Speicherung und Verbrauch', 'Betriebsmodi für Autarkie, Kostenoptimierung oder Notstrom', 'Solar-Notstrom bei Stromausfall', 'Produktion, Kosten und Einsparungen in der App'],
    setup: ['Analyse Ihres Energieverbrauchs', 'Individuelles Konzept für Ihr Gesamtsystem', 'Installation der Smart-Controller', 'Einrichtung der automatischen Energieverteilung'],
    brands: 'Komponenten von Fronius und SMARTFOX',
    warranty: 'Garantien für Komponenten und Installation',
  }),
  faq: faq('energiemanagement'),
};
