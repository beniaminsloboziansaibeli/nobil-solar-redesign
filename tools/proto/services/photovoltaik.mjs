// Photovoltaik (task 3.2 pilot) — all copy from docs/content/photovoltaik.md (live page) unless marked NEU.
// One data object per service page; tools/proto/service.mjs turns it into sections. City pages = same shape.
import fs from 'node:fs';
import path from 'node:path';

const faq = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, '../data/faq-photovoltaik.json'), 'utf8'));

const PV_BLACK = { name: 'products/pv-module-full-black', w: 1288, h: 1800, alt: 'Solarmodul im Full-Black-Design' };

export default {
  slug: 'photovoltaik',
  file: 'photovoltaik.html',
  url: '/photovoltaik/',
  name: 'Photovoltaik',
  quiz: 'pv', // pre-ticked service in the inline quiz
  title: 'Photovoltaik Augsburg | Preise, Installation &amp; Amortisation | Nobil Solar',
  description: 'Photovoltaik aus einer Hand in Augsburg: Planung, Montage und Inbetriebnahme, Speicher optional ⚡ Klare Kosten - realistische Amortisation ☝ Unterstützung bei Anmeldung und Dokumenten ⬆ Bis zu 30 Jahre Modulgarantie - je nach Modul!',

  hero: {
    eyebrow: 'Photovoltaik aus einer Hand', // from the meta description
    h1: 'Photovoltaik Augsburg', // live H1 has a Cyrillic „А" — fixed here (CONTENT.md)
    lead: 'Zahlen Sie weniger für Strom und vergessen Sie steigende Tarife. Ihre eigene PV-Anlage mit staatlicher Förderung senkt die Kosten für Solarstrom, erhöht Ihren Eigenverbrauch und macht Ihr Zuhause vollständig energieunabhängig.',
    media: { id: 'S1', img: 'services/pv-haus', w: 2560, h: 1429, pos: '72%', alt: 'Einfamilienhaus mit Photovoltaikanlage auf dem Dach in der Abenddämmerung' },
    facts: [
      { num: '4,9', star: true, label: 'Bewertung bei Google' },
      { num: '1–2', unit: ' Werktage', label: 'bis zu Ihrem Angebot' },
      { pre: 'bis zu', num: '30', unit: ' Jahre', label: 'Modulgarantie – je nach Modul' },
    ],
  },

  // the page's wow: one day on the house, the energy flows change per stop (DESIGN §7c).
  // flows = ids of FLOWS in service.mjs · sun = high | low | down (down = evening light, windows lit) · gridOff = power cut
  flow: {
    eyebrow: 'Ein Tag mit Ihrer Solaranlage', // NEU – bitte prüfen
    title: 'Unabhängig vom Strompreis – Ihre Solaranlage mit Batteriespeicher',
    stops: [
      { id: 'mittag', time: 'Mittags', title: 'Sparen', sun: 'high', text: 'Senken Sie Ihre Solarstromkosten und machen Sie sich unabhängig von steigenden Tarifen.', flows: ['pv-home', 'pv-batt', 'pv-hp', 'pv-grid'] },
      { id: 'auto', time: 'Nachmittags', title: 'Elektromobilität', sun: 'low', text: 'Laden Sie Ihr Elektrofahrzeug mit eigener Solarenergie – tagsüber direkt von den Modulen, nachts aus dem Batteriespeicher. Mit einer Wallbox-Solar-Lösung laden Sie bis zu viermal günstiger als mit Benzin.', link: ['Passende Wallbox finden', '/wallbox/'], flows: ['pv-home', 'pv-car'] },
      { id: 'abend', time: 'Abends', title: 'Speicher', sun: 'down', text: 'Die Sonne geht unter, der Speicher übernimmt – Ihr Haus läuft weiter mit eigenem Strom.', flows: ['batt-home'] }, // text from Home (Stromspeicher)
      { id: 'notstrom', time: 'Stromausfall', title: 'Zuverlässigkeit', sun: 'down', text: 'Ihre Anlage gewährleistet eine stabile und sichere Stromversorgung – auch bei Stromausfällen dank integriertem Solar-Notstrom.', list: ['Automatisches Umschalten in ca. 1 Sekunde – nahtlose Versorgung ohne Unterbrechung', 'Zuverlässige Stromversorgung kritischer Verbraucher – z. B. Beleuchtung, Router, Heizung', 'Flexible Systeme – ein- oder dreiphasige Lösungen mit projektabhängiger Leistung'], link: ['Jetzt Solar-Notstrom sichern', '#quiz'], flows: ['batt-home'], gridOff: true },
    ],
  },

  steps: {
    eyebrow: 'So arbeiten wir',
    title: '3 Schritte zu Ihrer eigenen Solaranlage',
    first: { title: 'Schnelle Kalkulation', text: 'Füllen Sie ein kurzes Formular aus und erhalten Sie innerhalb von 1–2 Werktagen eine präzise Berechnung von Ersparnis, Kosten und Amortisationszeit Ihrer Solaranlage mit Speicher.', action: 'Systemberechnung starten' },
    next: [
      { title: 'Individuelle Beratung – kostenlos und unverbindlich', text: 'Unser Ingenieur analysiert Ihr Objekt anhand von Satellitendaten, plant die optimale PV-Anlage inklusive Fördermöglichkeiten und erstellt ein transparentes, maßgeschneidertes Angebot.' },
      { title: 'Schlüsselfertige Installation und Inbetriebnahme', text: 'Wir montieren und konfigurieren Ihre komplette Solaranlage, richten das Monitoring ein und weisen Sie in die Nutzung ein. Die Montage dauert in der Regel 1–3 Tage, die Inbetriebnahme 1–5 Tage – danach nutzen Sie Ihre eigene Energie und senken nachhaltig Ihre Stromkosten.' },
    ],
    note: 'Hinweis: Der genaue Umfang und der Zeitplan der Arbeiten richten sich nach den individuellen Gegebenheiten Ihres Hauses. Alle Details werden bereits in der Angebotsphase verbindlich im Zeit- und Ablaufplan festgehalten.',
  },

  products: {
    title: 'Leistungsstarke Solarmodule',
    intro: [
      'Unsere Systeme basieren auf hochmodernen Photovoltaikmodulen mit Back-Contact-Technologie.',
      'Diese fortschrittliche Zellarchitektur gewährleistet einen besonders hohen Wirkungsgrad sowie eine überlegene Temperaturbeständigkeit gegenüber herkömmlichen Modulen.',
    ],
    image: { name: 'products/pv-module-full-black', w: 1288, h: 1800, alt: 'Solarmodul im Full-Black-Design' },
    // name = short label for the module type (NEU – bitte prüfen), facts = the live bullet points
    items: [
      { pre: 'bis', num: '23,8', unit: '%', label: 'Modulwirkungsgrad', name: 'ABC-Modul, Dual-Glass', img: PV_BLACK, facts: ['3. Generation ABC-Modul mit Dual-Glass-Design', 'Geringe Leistungsdämpfung: ≤ 1 % Degradation im 1. Jahr, ≤ 0,35 %/Jahr danach; verbesserter Leistungstemperaturkoeffizient (–0,26 %/°C)', 'Langfristige Garantien: 25 Jahre Produkt- und 30 Jahre Leistungsgarantie'] },
      { pre: 'bis zu', num: '+30', unit: '%', label: 'Mehrertrag', name: 'TOPCon, bifazial', img: { name: 'products/pv-module-layers', w: 812, h: 1362, alt: 'Aufbau eines Glas-Glas-Solarmoduls' }, facts: ['N‑Typ TOPCon Halbzellen in bifazialer Ausführung – Mehrertrag durch rückseitige Lichtnutzung', 'Glas-Glas-Vollschwarzdesign (schwarze Zellen und Zellzwischenräume) für ästhetische Dächer', 'Hohe Widerstandsfähigkeit: Hagelklasse HW3, Brandklasse A, sehr hohe Belastbarkeit bis 620 kg/m²'] },
      { num: '480', unit: ' Wp', label: 'Spitzenleistung', name: 'Back-Contact, Full Black', img: PV_BLACK, facts: ['23,5 % Modulwirkungsgrad mit 108 N‑Typ Back-Contact-Halbzellen', 'Homogenes Full-Black-Design – keine sichtbaren Leiterbahnen; bifaziales Doppelglas (2×2 mm AR) für Mehrertrag von beiden Seiten', 'Hagelklasse 5 – maximaler Schutz bei Extremwitterung (Hagel, Sturm)'] },
    ],
    note: 'Hinweis: Die endgültige Auswahl an Modellen, Marken und Spezifikationen erfolgt maßgeschneidert für Ihr Vorhaben. Durch unsere Zusammenarbeit mit führenden europäischen Partnern profitieren Sie von attraktiven Preisen für Solarmodule und höchster Qualität der Geräte.',
    cta: 'Kostenlose Beratung',
    lineupPhoto: { name: 'ambient/fronius-haus-24-7', w: 1920, h: 1080, alt: 'Einfamilienhaus mit Photovoltaikanlage auf dem Dach' }, // Fronius, licensed
    // ---- brand variants E/F (2026-11-12, owners: 2–3 brands instead of 3 module types). Every figure is from the
    // manufacturer's datasheet (AIKO 202608_V4.1_DE, BAUER V4 Stand 01.12.24) or product page; profile, decision guide
    // and intro are NEU – bitte prüfen. Photos: manufacturer product pages (licence for all products sold).
    brandsIntro: [
      // 2026-11-13: Heckert added — APOLLON 2.0 is TOPCon/Schindel-Matrix, so „überwiegend" (NEU – bitte prüfen)
      'Wir verbauen Glas-Glas-Module im Full-Black-Design von drei Herstellern: AIKO, BAUER Solar und Heckert Solar – überwiegend mit Rückkontakt-Zellen (Back Contact). Da die Kontakte auf der Rückseite liegen, wirkt die Vorderseite einheitlich schwarz.',
      'Welches Modul zu Ihrem Dach passt, entscheiden wir gemeinsam bei der Planung.',
    ],
    brands: [
      {
        id: 'aiko', logo: 'aiko.svg', name: 'AIKO', tech: 'N-Typ ABC-Zellen · 3. Generation',
        profile: 'Hoher Wirkungsgrad auf kleiner Fläche',
        facts: [
          'Optimierung bei Teilverschattung',
          'Besserer Temperaturkoeffizient: −0,26 %/°C',
          'Degradation ≤ 1 % im ersten Jahr, danach ≤ 0,35 % pro Jahr',
          'Doppelglas 2,0 + 2,0 mm, Rahmen schwarz eloxiert',
          'Intersolar Award 2023 · Red Dot Design Award 2023',
        ],
        models: [
          { id: '3s54', name: 'Neostar 3S+54', short: 'Kompakt', img: { name: 'products/aiko-neostar-3s54', w: 330, h: 450, alt: 'Solarmodul AIKO Neostar 3S+54 Doppelglas in Schwarz' },
            figure: { pre: 'bis', num: '24,5', unit: ' %', label: 'Modulwirkungsgrad' },
            power: '480–490 W', eff: 'bis 24,5 %', size: '1762 × 1134 × 30 mm', weight: '24,2 kg', cells: '108 N-Typ ABC',
            warranty: ['30 Jahre', '30 Jahre'],
            sheet: 'https://aikosolar.com/wp-content/uploads/2026/09/Neostar-3SPlus54_AIKO-A-MCE54Db_480-490W-1762x1134x30mm_202608_V4.1_DE.pdf' },
          { id: '3s60', name: 'Neostar 3S+60', short: 'Mehr Leistung', img: { name: 'products/aiko-neostar-3s60', w: 320, h: 480, alt: 'Solarmodul AIKO Neostar 3S+60 Doppelglas in Schwarz' },
            figure: { pre: 'bis', num: '545', unit: ' W', label: 'Leistung pro Modul' },
            power: '515–545 W', eff: 'bis 24,6 %', size: '1954 × 1134 × 30 mm', weight: '27,1 kg', cells: '120 N-Typ ABC',
            warranty: ['25 Jahre', '30 Jahre'],
            sheet: 'https://aikosolar.com/wp-content/uploads/2026/09/Neostar-3SPlus60_AIKO-A-MCE60Db_515-545W-1954x1134x30mm_202608_V4.1_DE.pdf' },
        ],
        common: { glass: 'Doppelglas 2,0 + 2,0 mm', tk: '−0,26 %/°C', guaranteed: '88,85 %', load: '5400 Pa (vorne) / 2400 Pa (hinten)', hail: 'Ø 35 mm · 27,2 m/s', fire: 'Klasse A (IEC)', bifacial: '–' },
      },
      {
        id: 'bauer', logo: 'bauer-solar.svg', name: 'BAUER Solar', tech: 'Bifaziale Back-Contact-Halbzellen',
        profile: 'Glas-Glas Full Black mit deutschem Garantiegeber',
        facts: [
          'Anti-Shading-Technologie: Bei Teilverschattung wird der Strom umgeleitet, ohne dass Bypass-Dioden aktiviert werden müssen',
          'Deutscher Garantiegeber: Im Bedarfsfall übernimmt ein deutsches Unternehmen die Schadensregulierung',
          'Bifazial (70 % ± 5 %): bis zu 30 % Mehrertrag – je nach Untergrund',
          'Gehärtetes Antireflexions-Solarglas 2 × 2 mm, Brandklasse A, Hagelwiderstand HW3',
          'Makelloses Full-Black-Design ohne sichtbare Kontakte',
        ],
        models: [
          { id: 'bc-black', name: 'Glas-Glas Black Back Contact', short: 'Full Black', img: { name: 'products/bauer-bc-black-front', w: 900, h: 1365, alt: 'Solarmodul BAUER Glas-Glas Black Back Contact, Vorderseite' },
            back: { name: 'products/bauer-bc-black-back', w: 900, h: 1431, alt: 'Rückseite des bifazialen BAUER-Moduls mit transparentem Glas und drei Anschlussdosen' },
            figure: { pre: 'bis zu', num: '+30', unit: ' %', label: 'Mehrertrag durch die Rückseite' },
            power: '480–490 W', eff: 'bis 24,0 %', size: '1800 × 1134 × 30 mm', weight: '24,8 kg', cells: '108 Back-Contact-Halbzellen',
            warranty: ['30 Jahre', '30 Jahre'],
            sheet: 'https://bauer-solar.de/wp-content/uploads/pdfs/BS-108M10BCBB-GG.DEU.pdf' },
        ],
        common: { glass: 'Glas-Glas 2 × 2 mm, Antireflex', tk: '−0,26 %/°C', guaranteed: '88,85 %', load: 'bis zu 5400 Pa', hail: 'HW3 · Ø 30 mm', fire: 'Klasse A (IEC 61730-2)', bifacial: '70 % ± 5 %' },
      },
      // Heckert (user 2026-11-13: ZEUS 3.0+ Full Black + APOLLON 2.0) — datasheets ZEUS 3.0+ Stand 11/2025, APOLLON 2.0 Stand 11/2026.
      // The models differ in the table values → per-model `common` overrides the brand's.
      {
        id: 'heckert', logo: 'heckert-solar.svg', name: 'Heckert Solar', tech: 'Back Contact & Schindel-Matrix · Glas-Glas',
        profile: 'Deutscher Hersteller – auch Made in Germany',
        facts: [
          'Deutscher Garantiegeber und persönlicher Service direkt vom Hersteller',
          'APOLLON 2.0: entwickelt, gefertigt und geprüft in Deutschland – entwickelt vom Fraunhofer ISE',
          'Optimales Verschattungsverhalten',
          'Bifaziales Glas-Glas-Modul im brillanten Full-Black-Design',
          'APOLLON 2.0: frei von giftigem Blei und PFAS',
        ],
        models: [
          { id: 'zeus', name: 'ZEUS 3.0+ Full Black', short: 'Back Contact', img: { name: 'products/heckert-zeus-3-plus-full-black', w: 900, h: 1378, alt: 'Solarmodul Heckert Solar ZEUS 3.0+ Full Black' },
            figure: { pre: 'bis', num: '24,3', unit: ' %', label: 'Modulwirkungsgrad' },
            power: '480–485 W', eff: 'bis 24,3 %', size: '1762 × 1134 × 30 mm', weight: '24,2 kg', cells: '108 N-Typ ABC-Halbzellen',
            warranty: ['30 Jahre', '30 Jahre'],
            common: { glass: '2 mm AR-Glas + 2 mm Glas', bifacial: 'bis 42 % ± 5 %', tk: '−0,26 %/°C', guaranteed: '84,95 %', hail: 'HW3' },
            sheet: 'https://www.heckertsolar.com/media/8d/c0/c0/1792667030/0050568946b81fd1b3c107d92b350109.pdf?ts=1792667030' },
          { id: 'apollon', name: 'APOLLON 2.0', short: 'Made in Germany', img: { name: 'products/heckert-apollon-2', w: 900, h: 1398, alt: 'Solarmodul Heckert Solar APOLLON 2.0 im Full-Black-Design' },
            figure: { pre: 'bis', num: '460', unit: ' W', label: 'Leistung pro Modul' },
            power: '445–460 W', eff: 'bis 23,0 %', size: '1762 × 1134 × 30 mm', weight: '23,5 kg', cells: '396 N-Typ TOPCon-Schindelzellen',
            warranty: ['30 Jahre', '30 Jahre'],
            common: { glass: '2 mm AR-Glas + 2 mm Glas', bifacial: 'ja (ohne %-Angabe)', tk: '−0,34 %/°C', guaranteed: '87,40 %', hail: '–' },
            sheet: 'https://www.heckertsolar.com/media/c5/e4/e7/1794487328/0050568946b81fd1b7d2ce913cc86109.pdf?ts=1794487328' },
        ],
        common: { load: '5400 Pa (Druck) / 2400 Pa (Sog)', fire: 'Klasse A (IEC 61730)' },
      },
    ],
    // ---- 3c showcase (✓ user 2026-11-17): Heckert ZEUS 3.0+ Full Black as lead (German manufacturer), I2 „dunkel“ — the PV
    // energy flow is light, so this is the page's dark band; AIKO + Heckert with model tabs. Figures from the Heckert datasheet
    // above. Badge, captions, `ask`: NEU – bitte prüfen. No roof photo of Heckert modules yet (Heckert has packshots only).
    showcase: {
      eyebrow: 'Unsere Empfehlung', // NEU – bitte prüfen
      look: 'dark', models: true,
      // user 2026-11-19: AIKO first („pune pe primul loc AIKO“); Heckert ZEUS kept as the alternative lead
      lead: 'aiko-neostar',
      leads: {
        'aiko-neostar': {
          label: 'AIKO Neostar 3S+60', brand: 'aiko', model: 1, over: 'left', ask: 'Passt das Neostar zu Ihrem Dach?',
          tiles: [
            { type: 'img', size: 'hero', cut: true, pos: '85%', img: { name: 'products/aiko-neostar-3s60', w: 320, h: 480, alt: 'Solarmodul AIKO Neostar 3S+60 Doppelglas in Schwarz' } },
            { type: 'badge', title: 'Ausgezeichnet', text: 'Intersolar Award 2023 · Red Dot Design Award 2023' },
            { type: 'num', pre: 'bis', num: '24,6', unit: ' %', label: 'Modulwirkungsgrad' },
            { type: 'img', size: 'tall', cut: true, img: { name: 'products/aiko-neostar-3s54', w: 330, h: 450, alt: 'Solarmodul AIKO Neostar 3S+54 Doppelglas in Schwarz' }, caption: 'Kompakt: Neostar 3S+54' },
            { type: 'num', pre: 'bis', num: '545', unit: ' W', label: 'Leistung pro Modul' },
            { type: 'num', num: '30', unit: ' Jahre', label: 'Leistungsgarantie' },
            { type: 'img', size: 'wide', img: { name: 'ambient/fronius-haus-24-7', w: 1920, h: 1080, alt: 'Einfamilienhaus mit Photovoltaikanlage auf dem Dach' } },
            { type: 'cta' },
          ],
        },
        'heckert-zeus': {
          label: 'Heckert Solar ZEUS 3.0+ Full Black', brand: 'heckert', model: 0, over: 'left', ask: 'Passt das ZEUS 3.0+ zu Ihrem Dach?',
          tiles: [
            { type: 'img', size: 'hero', cut: true, pos: '85%', img: { name: 'products/heckert-zeus-3-plus-full-black', w: 900, h: 1378, alt: 'Solarmodul Heckert Solar ZEUS 3.0+ Full Black' } },
            { type: 'badge', title: 'Deutscher Hersteller', text: 'Deutscher Garantiegeber und persönlicher Service direkt vom Hersteller' },
            { type: 'num', pre: 'bis', num: '24,3', unit: ' %', label: 'Modulwirkungsgrad' },
            { type: 'img', size: 'tall', cut: true, img: { name: 'products/heckert-apollon-2', w: 900, h: 1398, alt: 'Solarmodul Heckert Solar APOLLON 2.0 im Full-Black-Design' }, caption: 'Made in Germany: APOLLON 2.0' },
            { type: 'num', num: '480–485', unit: ' W', label: 'Leistung pro Modul' },
            { type: 'num', num: '30', unit: ' Jahre', label: 'Produkt- und Leistungsgarantie' },
            { type: 'img', size: 'wide', img: { name: 'ambient/fronius-haus-24-7', w: 1920, h: 1080, alt: 'Einfamilienhaus mit Photovoltaikanlage auf dem Dach' } },
            { type: 'cta' },
          ],
        },
      },
    },
    // the values every module shares (all five datasheets, 2026-11-19) — one line instead of four table rows. NEU – bitte prüfen
    brandsTableCommon: '<strong>Bei allen Modellen:</strong> Glas-Glas 2 + 2 mm · 30-mm-Rahmen · Brandschutzklasse A · Prüflast bis 5400 Pa',
    brandsTableNote: 'Angaben laut Datenblatt des Herstellers (Stand: AIKO 08/2026, BAUER 12/2024, Heckert 11/2025 und 11/2026); „–“ = keine Angabe. Änderungen vorbehalten.',
    // decision guide „Welches Modul passt?" — NEU – bitte prüfen
    brandsGuide: {
      title: 'Welches Modul passt zu Ihrem Dach?',
      items: [
        { when: 'Kleine oder verwinkelte Dachfläche', pick: 'AIKO Neostar 3S+54', why: 'kompaktes Format, 1762 mm lang, 24,2 kg' },
        { when: 'Möglichst viel Leistung pro Modul', pick: 'AIKO Neostar 3S+60', why: 'bis 545 W und 24,6 % Wirkungsgrad' },
        { when: 'Bifazialer Mehrertrag und deutscher Garantiegeber', pick: 'BAUER Glas-Glas Black', why: 'z. B. auf Flachdach oder Carport mit hellem Untergrund' },
        { when: 'Ein Modul „Made in Germany“', pick: 'Heckert APOLLON 2.0', why: 'entwickelt, gefertigt und geprüft in Deutschland' },
      ],
    },
    // ---- product-section variants (2026-10-21, open): img = placeholder product shot until the owners send the real one
    // (brand + model per item still missing → shown as a prototype slot). system = the whole PV system with partner logos
    // per component (all NEU – bitte prüfen: which partner for which component).
    system: {
      title: 'Ihre Anlage – Komponenten führender Hersteller',
      intro: 'Wir verbauen ausschließlich Markenkomponenten, die wir selbst geprüft haben – abgestimmt auf Ihr Dach und Ihren Verbrauch.',
      parts: [
        { name: 'Solarmodule', text: 'Back-Contact-Module im Full-Black-Design.', img: PV_BLACK, brands: ['aiko.svg', 'heckert-solar.svg', 'bauer-solar.svg'] },
        { name: 'Wechselrichter', text: 'Hybrid-Wechselrichter mit Monitoring per App.', media: 'PR-WR', brands: ['fronius', 'sungrow', 'solax'] },
        { name: 'Stromspeicher', text: 'Modulare Batteriespeicher, jederzeit erweiterbar.', img: { name: 'products/swisswatt-one-battery', w: 1288, h: 1800, alt: 'Batteriespeicher' }, brands: ['byd', 'e3dc.svg'] },
        { name: 'Montagesystem', text: 'Sturm- und schneesichere Unterkonstruktion für jedes Dach.', media: 'PR-MS', brands: ['k2-systems'] },
      ],
    },
  },

  benefits: {
    title: 'Ihre Vorteile mit Nobil Solar',
    groups: [
      { title: 'Modernste Technologie und maximale Effizienz', items: ['Hocheffiziente Back-Contact-Module – mit bis zu 30 Jahren Garantie', 'Smarte Wechselrichter', 'Leistungsstarke Batteriespeicher', 'Mehr Ertrag', 'Dauerhaft stabile Leistung – im Sommer wie im Winter'] },
      { title: 'Schlüsselfertige Umsetzung – ohne bürokratischen Aufwand', items: ['Detaillierte Dach- und Verbrauchsanalyse', 'Präzise Planung', 'Termingerechte Montage', 'Komplette Abwicklung bis zum Netzanschluss', 'Registrierung und Fördermittelanträge', 'Alle Formalitäten aus einer Hand'] },
      { title: 'Zuverlässigkeit und Erfahrung', items: ['Einsatz ausschließlich europäischer Premium-Komponenten', 'Zertifizierung nach IEC 61215/61730', 'Transparente Kostenstruktur', 'Verbindliche Zeitpläne', 'Umsetzung nach höchsten deutschen Qualitätsstandards'] },
      { title: 'Service und Support 24/7', items: ['Kontinuierliches Online-Monitoring', 'Präventive Wartung für maximale Betriebssicherheit', 'Schneller und zuverlässiger Support', 'Garantien für Module, Wechselrichter und Installationsleistungen', 'Verantwortliches Projektteam von A bis Z', 'Höchste Qualität und volle Transparenz'] },
    ],
  },

  quizIntro: 'Starten Sie unsere kurze Systemberechnung und erhalten Sie eine individuelle Kalkulation – der einfachste Weg, Ihr Photovoltaik-Eigenverbrauchspotenzial zu optimieren und Ihre Energiekosten nachhaltig zu senken.',

  // „Photovoltaik in Augsburg – ausführlich" (task 4.6, user 2026-10-26): the long SEO text of the live HOME page
  // (docs/content/home.md), moved here as a folded section before the FAQ. Body verbatim; title + intro NEU – bitte prüfen.
  // Item = one live H2; { h } = its live H3 sub-heads.
  detail: {
    title: 'Photovoltaik in Augsburg – ausführlich',
    intro: 'Von der Dachanalyse bis zur Wartung: alles Wichtige zu Ihrer Solaranlage in Augsburg, Schritt für Schritt erklärt.',
    items: [
      { title: 'PV-Anlage in Augsburg – Von der Idee bis zur fertigen Installation', body: [
        'Der Weg zur eigenen Photovoltaik in Augsburg muss nicht kompliziert sein. Wir begleiten Sie vom ersten Satelliten-Check der Dachfläche bis zur finalen Netzeinspeisung. Eine moderne Photovoltaikanlage ist ein maßgeschneidertes System, das Erzeugung und Verbrauch perfekt ausbalanciert. Nach der digitalen Planung erfolgt die Montage der Solaranlage meist innerhalb weniger Tage. Wir kümmern uns um die elektrische Einbindung und die bürokratische Abnahme, damit Ihre PV-Anlage sofort einsatzbereit ist.',
        'Unser Prozess für Ihre PV-Anlagen:',
        { list: ['Digitale Analyse der Dachflächen und Verbräuche.', 'Transparentes Angebot ohne versteckte Kosten.', 'Fachgerechte Montage und Einrichtung des Systems.'] },
      ] },
      { title: 'Verschattung am Dach – Schatten und Markisen realistisch bewerten', body: [
        'Ein Schornstein oder der Baum des Nachbarn können die Rendite schmälern. Deshalb ist eine exakte Verschattungsanalyse unverzichtbar. Wir simulieren den Sonnenlauf, damit die Solarplatten dort sitzen, wo sie maximalen Ertrag liefern. Moderne Solarmodule sind zwar effizient, aber nur eine kluge Platzierung der PV Module garantiert langfristige Gewinne. Wir bewerten Ihre Photovoltaik Module ehrlich, damit es im Winter keine bösen Überraschungen gibt.',
        { h: 'Ertragsprognose und Anlagen-Auslegung' },
        'Unsere Ertragsprognose basiert auf realen Wetterdaten der Region. Wir berechnen den Solarstrom so, dass das System Ihren Bedürfnissen entspricht – weder zu groß noch zu klein, sondern wirtschaftlich optimiert.',
      ] },
      { title: 'Strom sparen mit Solaranlage – Verlässliche Technik und erreichbarer Support', body: [
        'Wer Strom sparen und seine Stromkosten senken will, fragt sich oft: Funktioniert die Technik auch ohne täglichen Aufwand? Eine gute Solaranlage muss im Alltag unsichtbar bleiben. Wir setzen auf ein System, das einfach läuft: hochwertige Hardware, proaktive Überwachung und ein Team, das bei Fragen wirklich erreichbar ist. So wird aus Solarstrom keine technische Belastung, sondern eine verlässliche Ersparnis. Sie kaufen bei uns nicht nur Module, sondern die Sicherheit, dass Ihre Energieversorgung langfristig funktioniert.',
        { h: 'Qualitätskomponenten – fair kalkuliert' },
        'Wir verbauen Photovoltaik-Module und Wechselrichter, die auf Langlebigkeit ausgelegt sind. Statt teurer Marketing-Gags erhalten Sie bei uns rationale Technik zu fairen Konditionen. Da wir ohne unnötigen Overhead arbeiten, bieten wir Premium-Qualität oft günstiger an als große Ketten. Alles bleibt für Sie transparent – Sie zahlen für echte Leistung, nicht für den Namen.',
        { h: 'Schnelles Umschalten bei Stromausfall' },
        'Wenn das Netz ausfällt, zählt jede Millisekunde. Während Standardlösungen oft Sekunden brauchen, schaltet unser System bei einem Blackout so schnell auf Notstrom um, dass Ihr Internet und die Heizung ohne Neustart weiterlaufen. Wir planen diese Ersatzstrom-Lösung individuell für Ihr Haus und testen sie live bei der Übergabe, damit im Ernstfall alles reibungslos klappt.',
        { h: 'Fernüberwachung – Probleme früh erkennen' },
        'Damit Sie nicht ständig Apps prüfen müssen, übernehmen wir das PV Monitoring. Wir sehen Unregelmäßigkeiten meist früher als Sie und können oft aus der Ferne eingreifen, bevor Erträge verloren gehen. Das Ziel ist schlichtweg Ruhe: Wir halten die Technik im Hintergrund fit, während Sie die Sonne genießen.',
        { h: 'Technische Beratung ohne Verkaufsdruck' },
        'Unsere Photovoltaik-Beratung ist ein Gespräch von Techniker zu Kunde, nicht von Verkäufer zu Interessent. Wir analysieren Ihr Dach, nennen Ihnen klare Fakten und zeigen Grenzen auf. Ohne Druck und ohne Floskeln. Wir liefern Ihnen die Basis, damit Sie eine Entscheidung treffen können, die auch in zehn Jahren noch wirtschaftlich sinnvoll ist.',
      ] },
      { title: 'Heimspeicher und Batterie-Systeme – Eigenverbrauch sinnvoll erhöhen', body: [
        'Der wahre Schlüssel zur Unabhängigkeit ist der Eigenverbrauch. Da die Sonne meist dann am stärksten scheint, wenn niemand zu Hause ist, hilft ein moderner Batteriespeicher, diese Energie für den Abend und die Nacht zu konservieren. Ein Stromspeicher in Augsburg ist heute fast schon Standard bei jeder Neuinstallation. Mit einer klugen Speicherlösung nutzen Sie Ihren Solarstrom dann, wenn Sie ihn wirklich brauchen – für das Kochen, die Beleuchtung oder die Unterhaltungselektronik. So bleibt der teure Strom vom Versorger da, wo er ist: im öffentlichen Netz.',
      ] },
      { title: 'Ladestation zu Hause – Sicher laden und flexibel bleiben', body: [
        'Eigene E-Ladestellen am Haus machen unabhängig und das E-Auto laden komfortabel. Wir planen Ihre neue Ladestation E-Auto so, dass sie sicher und optisch sauber in die Hauselektrik integriert wird. Wer eine verlässliche Ladestation in der Nähe seines Stellplatzes sucht, erhält bei uns eine fachgerechte Wallbox Installation in Augsburg. Wir montieren diese Wallbox professionell und kümmern uns um die gesamte technische Einbindung. Wenn Sie Ihre neue Wallbox installieren in Augsburg, profitieren Sie von maximaler Sicherheit ohne Überlastung des Netzes. Als Experten für die Wallbox in Augsburg sorgen wir dafür, dass Ihr Fahrzeug flexibel und jederzeit einsatzbereit bleibt.',
      ] },
      { title: 'Heizen als System – Effizienz im Alltag statt Theorie', body: [
        'Die intelligente Verknüpfung von Eigenstrom und Wärme ist die Basis moderner Haustechnik. Effiziente Wärmepumpen nutzen die Energie vom Dach, um das gesamte Gebäude nachhaltig zu temperieren. Auch eine Wärmepumpe Altbau-Lösung ist heute dank fortschrittlicher Luft-Wasser-Wärmepumpe-Technik problemlos und wirtschaftlich umsetzbar. Wir planen dieses Heizungssystem als Einheit: Das Energiemanagement steuert die Wärmepumpen Augsburg-weit so, dass sie bevorzugt bei hohem Solarertrag arbeiten. Ob eine spezialisierte Brauchwasserwärmepumpe zur gezielten Entlastung oder eine vollwertige Luft-Wasser-Wärmepumpe für den gesamten Wärmebedarf – die Abstimmung im Gesamtsystem ist der Schlüssel zur Ersparnis. Durch die Integration einer Warmwasser Wärmepumpe in Ihre Photovoltaik-Strategie senken Sie die Betriebskosten spürbar. Dieses Wärmesystem macht aus komplexer Theorie eine lohnende Investition in Ihre Unabhängigkeit.',
      ] },
      { title: 'Nach dem Aufbau – Inbetriebnahme, Wartung und Hilfe bei Störungen', body: [
        'Unsere Arbeit endet nicht mit dem Festziehen der letzten Schraube. Die förmliche Inbetriebnahme und die Unterstützung bei der Netzbetreiber-Anmeldung gehören für uns fest zum Service dazu. Wir lassen Sie nicht mit dem Papierkram allein. Auch nach dem Kauf bleiben wir Ihr Partner für die PV Wartung oder falls eine Komponente wie der Wechselrichter einmal einen Defekt aufweist. Ein kurzer Anruf genügt, und wir kümmern uns um die Diagnose und Behebung, damit Ihre Anlage schnellstmöglich wieder volle Erträge liefert.',
      ] },
      { title: 'Einsatzgebiet in Augsburg – Stadtteile mit Einfamilienhäusern', body: [
        'Wir realisieren Projekte im gesamten Stadtgebiet, von Göggingen, Inningen und Bergheim bis Haunstetten oder Siebenbrunn. Auch in Hochzoll, der Firnhaberau, im Spickel, Bärenkeller, Kriegshaber und Lechhausen sind wir Ihr Partner für Photovoltaik in Augsburg. Suchen Sie eine Solaranlage in meiner Nähe oder eine fachgerechte Photovoltaikanlage in meiner Nähe, kommen wir für Solar in Augsburg direkt zu Ihnen. Wir kennen die Photovoltaik-Region genau und bieten Ihnen eine kompetente Photovoltaik in meiner Nähe direkt vor Ort. Wir kommen gerne für einen Vor-Ort-Termin zu Ihnen, um die Bedingungen zu bewerten und einen exakten Plan sowie die Berechnung für Ihr konkretes Haus zu erstellen.',
      ] },
    ],
  },
  faq,
};
