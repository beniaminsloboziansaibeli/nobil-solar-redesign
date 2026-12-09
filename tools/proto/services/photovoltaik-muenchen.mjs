// Photovoltaik München (task 3.10) — city page on the PV template; copy from docs/content/photovoltaik-munchen.md (live).
// Same modules and steps as /photovoltaik/; own texts where the live page names München.
import pv from './photovoltaik.mjs';
import { faq } from './shared.mjs';

export default {
  ...pv,
  slug: 'photovoltaik-munchen', file: 'photovoltaik-munchen.html', url: '/photovoltaik-munchen/', name: 'Photovoltaik München',
  detail: null, // the Augsburg text (task 4.6) stays on /photovoltaik/ only
  title: 'Photovoltaik München | Preise, Installation &amp; Amortisation | Nobil Solar',
  description: 'Photovoltaik aus einer Hand in München: Planung, Montage und Inbetriebnahme, Speicher optional ⚡ Klare Kosten - realistische Amortisation ☝ Unterstützung bei Anmeldung und Dokumenten ⬆ Bis zu 30 Jahre Modulgarantie - je nach Modul!',
  hero: {
    ...pv.hero,
    h1: 'Photovoltaik München',
    lead: 'Zahlen Sie weniger für Strom und vergessen Sie steigende Tarife. Ihre eigene Photovoltaik-Anlage in München mit staatlicher Förderung senkt die Kosten für Solarstrom, erhöht Ihren Eigenverbrauch und macht Ihr Zuhause vollständig energieunabhängig.',
    media: { id: 'S1', img: 'services/pv-haus-abend', w: 2560, h: 1429, pos: '70%', alt: 'Einfamilienhaus mit Photovoltaikanlage bei Sonnenuntergang' },
  },
  flow: {
    ...pv.flow,
    stops: [
      { id: 'mittag', time: 'Mittags', title: 'Sparen', sun: 'high', text: 'Senken Sie Ihre Solarstromkosten und machen Sie sich unabhängig von steigenden Tarifen.', flows: ['pv-home', 'pv-batt', 'pv-hp', 'pv-grid'] },
      { id: 'auto', time: 'Nachmittags', title: 'Elektromobilität', sun: 'low', text: 'Laden Sie Ihr Elektrofahrzeug mit eigener Solarenergie aus Ihrer Photovoltaikanlage in München – tagsüber direkt von den Modulen, nachts aus dem Batteriespeicher. Mit einer Wallbox-Solar-Lösung laden Sie bis zu viermal günstiger als mit Benzin.', list: ['Intelligentes Energiemanagement: Solarstrom hat automatisch Vorrang, die Ladeleistung der Wallbox passt sich dynamisch an.', 'Bereit für die Zukunft: Mit bidirektionalen Wallboxen (V2H) nutzen Sie die Batterie Ihres Elektrofahrzeugs als zusätzliche Energiequelle für Ihr Zuhause.'], link: ['Passende Wallbox finden', '/wallbox/'], flows: ['pv-home', 'pv-car'] },
      { id: 'abend', time: 'Abends', title: 'Ökologie', sun: 'down', text: 'Saubere Energie mit minimalem CO₂-Fußabdruck und maximaler Effizienz.', flows: ['batt-home'] },
      { id: 'notstrom', time: 'Stromausfall', title: 'Zuverlässigkeit', sun: 'down', text: 'Photovoltaikanlage und Batteriespeicher mit Notstromfunktion gewährleisten eine unterbrechungsfreie Stromversorgung Ihres Hauses – automatisch und ohne Ihr Eingreifen.', list: ['Automatisches Umschalten in ca. 1 Sekunde – nahtlose Versorgung ohne Unterbrechung', 'Zuverlässige Stromversorgung kritischer Verbraucher – z. B. Beleuchtung, Router, Heizung', 'Flexible Systeme – ein- oder dreiphasige Lösungen mit projektabhängiger Leistung'], link: ['Jetzt Solar-Notstrom sichern', '#quiz'], flows: ['batt-home'], gridOff: true },
    ],
  },
  products: {
    ...pv.products,
    title: 'Leistungsstarke Solarmodule für Ihre Photovoltaik in München',
    note: 'Hinweis: Die endgültige Auswahl an Modellen, Marken und Spezifikationen erfolgt individuell und maßgeschneidert für Ihr Photovoltaik-Projekt in München. Dank unserer Zusammenarbeit mit führenden europäischen Partnern profitieren Sie von attraktiven Preisen für Solarmodule und einer durchweg hohen Gerätequalität.',
  },
  // task 3.10b: local proof — the München customer first, the city on the map (texts from the live München FAQ)
  local: {
    city: 'München', customer: 'th', lon: 11.5755, lat: 48.1374,
    eyebrow: 'Photovoltaik in München', // NEU
    title: 'Rund 1.700 Sonnenstunden pro Jahr',
    text: 'München zählt mit rund 1.700 Sonnenstunden pro Jahr zu den sonnenreichsten Großstädten Deutschlands. Moderne n-Typ-Module arbeiten zudem auch bei diffusem Licht und bedecktem Himmel effizient, sodass Ihre Anlage über das ganze Jahr hinweg zuverlässig Solarstrom produziert.',
  },
  kundenFirst: 'th',
  faq: faq('photovoltaik-munchen'),
};
