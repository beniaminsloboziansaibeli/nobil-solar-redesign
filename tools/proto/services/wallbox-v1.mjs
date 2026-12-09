// Wallbox v1 (task 3.10, until 2026-11-15) — kept for comparison only (prototype/wallbox-v1.html, noindex). Current: wallbox.mjs.
import { BENEFITS, serviceBenefits, FACT, faq, STEP_NOTE } from './shared.mjs';

export default {
  slug: 'wallbox', file: 'wallbox-v1.html', url: '/wallbox/', name: 'Wallbox', quiz: 'wallbox',
  title: 'Wallbox Installation Augsburg: Kosten &amp; Installation 11/22 kW | Nobil Solar',
  description: 'Auswahl und Einbau der Wallbox in Augsburg inkl. Schutztechnik, Netzprüfung und smarter Steuerung. Transparente Installationskosten, schnelle Termine und zuverlässige Umsetzung.',
  hero: {
    eyebrow: 'Laden mit eigener Sonnenenergie', // NEU – bitte prüfen
    h1: 'Wallbox',
    lead: 'Mit unserer Wallbox laden Sie Ihr Elektroauto besonders schnell und holen das Maximum aus Ihrer Solarenergie heraus.',
    media: { id: 'S5', img: 'services/wallbox', w: 2560, h: 1445, pos: '66%', alt: 'Elektroauto im Carport neben einer Wallbox an der Hauswand' },
    facts: [FACT.google, FACT.offer, { pre: 'bis zu', num: '22', unit: ' kW', label: 'Ladeleistung' }],
  },
  flow: {
    theme: 'charge', // task 3.10b: sun → wallbox → car; the car's charge per stop is illustrative
    eyebrow: 'Ihr Auto fährt mit Sonne', // NEU – bitte prüfen
    title: 'Ihre Vorteile mit einer Wallbox',
    intro: 'Eine Wallbox lädt Ihr Elektrofahrzeug deutlich schneller und sicherer als eine herkömmliche Steckdose. Mit Ladeleistungen von bis zu 22 kW verkürzt sie die Ladezeit um bis zu 50 % gegenüber dem Haushaltsstrom.',
    stops: [
      { id: 'mittag', time: 'Mittags', title: 'Solares Laden', sun: 'high', level: 70, state: 'Lädt mit Solarstrom', text: 'Dank nahtloser Integration in Ihre Solaranlage und Ihren Speicher wird überschüssige Solarenergie direkt zum Laden genutzt.', flows: ['pv-car', 'wb-car'] },
      { id: 'nachmittag', time: 'Nachmittags', title: 'Günstige Tarife', sun: 'low', level: 85, state: 'Lädt zum günstigen Tarif', text: 'Das intelligente Energiemanagement stimmt die Ladezeiten automatisch auf günstige Tarife ab.', flows: ['grid-car', 'wb-car'] },
      { id: 'abend', time: 'Abends', title: 'Sicher und komfortabel', sun: 'down', level: 100, state: 'Voll geladen – Zugang per RFID', text: 'Sicherheitsfunktionen wie RFID-Zugang und App-Monitoring bieten dabei höchsten Komfort und zuverlässigen Schutz beim Laden.', flows: [] },
    ], // stop titles NEU; texts = the live paragraph, split
  },
  reasons: {
    title: 'Die wichtigsten Funktionen moderner Ladestationen',
    items: [
      { title: 'Ladeleistung bis 22 kW', text: 'Bis zu 22 kW (400 V/32 A, dreiphasig) für besonders schnelles Laden Ihres Elektrofahrzeugs.' },
      { title: 'Langes Ladekabel', text: 'Sorgt für flexible Platzierung der Ladestation und bequemen Zugang zum Fahrzeug.' },
      { title: 'Solares Laden', text: 'Unterstützt „solares Laden“ über Ihr Energiemanagement – Ihr Auto lädt direkt mit überschüssiger PV-Energie.' },
      { title: 'RFID-Zugang', text: 'Schützt vor unbefugter Nutzung – Zugriff auf die Ladestation nur mit registriertem RFID-Tag.' },
      { title: 'Wetterfest', text: 'Zuverlässiger Betrieb im Außenbereich – bei jedem Wetter.' },
      { title: 'Lastmanagement', text: 'Verteilt die Leistung automatisch, wenn mehrere Ladestationen oder große Verbraucher gleichzeitig betrieben werden.' },
      { title: 'App-Steuerung', text: 'Fernsteuerung und Monitoring: Sie sehen Ladeverläufe, Statistiken und Einstellungen direkt auf Ihrem Smartphone.' },
      { title: 'Robustes Gehäuse', text: 'Metallgehäuse mit IK10-Schlagfestigkeit – für langlebigen, sicheren Betrieb.' },
    ], // titles NEU (live: icons only)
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
  products: {
    title: 'Modelle und Komplettlösungen',
    intro: [],
    image: { name: 'products/solax-wallbox', w: 1100, h: 1422, alt: 'Wallbox' },
    items: [
      { pre: 'bis zu', num: '22', unit: ' kW', label: 'Ladeleistung', name: 'Premium-Wallbox – Design by F. A. Porsche', facts: ['Bis zu 22 kW Ladeleistung, IP65-Gehäuse, 5-Meter-Kabel und RFID-Autorisierung.', 'Lässt sich in Ihr Energiemanagement einbinden, um überschüssige Solarenergie optimal zu nutzen.', 'Maximale Zuverlässigkeit in jeder Situation.'] }, // photo = the one the live Wallbox page shows (EVBox Elvi, old upload — not from a cleared source)
      { pre: 'bis', num: '22', unit: ' kW', label: 'Ladeleistung (7,2 / 11 / 22 kW)', name: 'Kompakte Premium-Ladelösung', facts: ['Dynamisches Lastmanagement, komplette Solarintegration, App-Steuerung und RFID.', 'In Verbindung mit den SolaX X-ESS Speichersystemen erzielen Sie maximale Effizienz.'] },
      { name: 'Weitere Hersteller auf Anfrage', text: 'Auf Anfrage bietet Nobil Solar auch Wallboxen von Go-e, EVBox, Mennekes und weiteren Herstellern an – mit unterschiedlichen Leistungsdaten und Optionen wie Spannung, Kabellänge, Sicherheitsfunktionen und Smart-Home-Integration.' },
    ],
    note: 'Hinweis: Die endgültige Auswahl an Modellen, Marken und Spezifikationen erfolgt maßgeschneidert für Ihr Vorhaben. Durch unsere Zusammenarbeit mit führenden europäischen Partnern profitieren Sie von attraktiven Preisen und höchster Qualität der Geräte.', // live mentions „Solarmodule" — copy of the PV page, removed
    cta: 'Kostenlose Beratung',
    // line-up D „Modellreihe" (2026-10-21): live models + Fronius Wattpilot Flex (cleared photo; copy from fronius.com, NEU – bitte prüfen)
    lineupIntro: 'Wallboxen führender Hersteller – eingebunden in Ihre PV-Anlage und Ihren Stromspeicher, damit Ihr E-Auto möglichst mit eigenem Solarstrom lädt.', // NEU
    lineup: [
      { pre: 'bis zu', num: '22', unit: ' kW', label: 'Ladeleistung', name: 'Premium-Wallbox – Design by F. A. Porsche', img: { name: 'products/evbox-elvi-wallbox-crop', w: 660, h: 470, alt: 'Premium-Wallbox' }, facts: ['Bis zu 22 kW Ladeleistung, IP65-Gehäuse, 5-Meter-Kabel und RFID-Autorisierung.', 'Lässt sich in Ihr Energiemanagement einbinden, um überschüssige Solarenergie optimal zu nutzen.', 'Maximale Zuverlässigkeit in jeder Situation.'] },
      { brand: 'SolaX', pre: 'bis', num: '22', unit: ' kW', label: 'Ladeleistung (7,2 / 11 / 22 kW)', name: 'Kompakte Premium-Ladelösung', img: { name: 'products/solax-wallbox', w: 1100, h: 1422, alt: 'SolaX Wallbox' }, facts: ['Dynamisches Lastmanagement, komplette Solarintegration, App-Steuerung und RFID.', 'In Verbindung mit den SolaX X-ESS Speichersystemen erzielen Sie maximale Effizienz.'] },
      { brand: 'Fronius · Wattpilot Flex', name: 'Solarstrom für das E-Auto', img: { name: 'products/fronius-wattpilot-flex', w: 1200, h: 1200, alt: 'Fronius Wattpilot Flex Wallbox' }, facts: ['Lädt Ihr E-Auto mit dem PV-Überschuss.', 'Abgestimmt auf das Fronius Energiesystem mit Wechselrichter und Speicher.'] },
    ],
    lineupOnly: true, // the line-up replaces the live key-figure row (same models)
    more: 'Auf Anfrage bietet Nobil Solar auch Wallboxen von Go-e, EVBox, Mennekes und weiteren Herstellern an – mit unterschiedlichen Leistungsdaten und Optionen wie Spannung, Kabellänge, Sicherheitsfunktionen und Smart-Home-Integration.',
  },
  benefits: BENEFITS,
  benefitsService: serviceBenefits({ // 3b.2 variant A — items from this page's live copy
    tech: ['Bis zu 22 kW Ladeleistung (dreiphasig)', 'Solares Laden mit überschüssigem PV-Strom', 'Lastmanagement für mehrere Ladepunkte', 'Zugangsschutz per RFID', 'Ladeverläufe und Statistiken in der App'],
    setup: ['Prüfung von Netzanschluss und Elektroinstallation', 'Ein- oder dreiphasig, V2H-ready', 'Einbindung in PV-Anlage oder Stromspeicher', 'Fachgerechte Installation'],
    brands: 'Wallboxen von SolaX und Fronius',
    warranty: 'Garantien für Wallbox und Installation',
  }),
  quizIntro: 'Starten Sie unsere kurze Systemberechnung und erhalten Sie eine individuelle Kalkulation – der einfachste Weg, Ihr Photovoltaik-Eigenverbrauchspotenzial zu optimieren und Ihre Energiekosten nachhaltig zu senken.',
  faq: faq('wallbox'),
};
