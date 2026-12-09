// German deck copy. Facts only from docs/CONTENT.md, DESIGN.md §1 (audit) and measured build/review numbers.
export default {
  lang: 'de',
  docTitle: 'Das neue nobil. — Designkonzept für nobil-solar.de',
  brand: 'Das neue nobil. · Designkonzept',
  author: 'Konzept & Design: Slobozian-Saibeli Beniamin',
  date: 'Oktober 2026',
  chapters: ['Vorher → Nachher', 'Haltung', 'Identität', 'Momente', 'Die Seiten', 'Vom Besuch zur Anfrage', 'Technik', 'Freigabe'],

  cover: { kicker: 'Designkonzept · nobil-solar.de', pre: 'Das neue' },

  glance: {
    eyebrow: 'Auf einen Blick',
    statement: 'Eine Website, die so ruhig und präzise wirkt wie eine gute Anlage — und Besucher Schritt für Schritt zur Anfrage führt.',
    facts: [['32', 'Seiten neu gestaltet'], ['1', 'Designsystem für alle Seiten'], ['3', 'Bildschirmbreiten je Seite geprüft'], ['1,3 kB', 'JavaScript beim ersten Laden']],
    toc: 'Inhalt',
  },

  start: {
    eyebrow: 'I · Vorher → Nachher',
    title: 'Eine solide Basis. Mit viel Potenzial.',
    text: 'Die bisherige Website hat, was vielen fehlt: echte Kundenvideos, 4,9 Sterne bei Google und eine klare Region. Diese Stärken gingen im Gesamtbild bisher unter.',
    caption: 'nobil-solar.de · Stand Oktober 2026',
  },

  improve: {
    eyebrow: 'Was wir verbessern',
    title: 'Sechs Dinge, die den Unterschied machen.',
    cols: ['Bisher', 'Neu'],
    rows: [
      ['Farbe', 'Orange auf Buttons, Überschriften und Flächen — alles gleich laut.', 'Orange nur noch als Sonne: ein Akzent, der den Blick führt.'],
      ['Lesbarkeit', 'Weiße Schrift auf Orange: Kontrast <b>2,8 : 1</b> — unter dem WCAG-Standard.', 'Hauptbutton Weiß auf Graphit: Kontrast <b>16,3 : 1</b>.'],
      ['Startseite', '<b>14</b> Abschnitte, mehrere davon doppelt.', '<b>8</b> Abschnitte — jeder beantwortet eine Frage.'],
      ['Sprache', 'Deutsch, Englisch und Rumänisch gemischt, „du“ und „Sie“.', 'Durchgehend Deutsch, durchgehend „Sie“.'],
      ['Datenschutz', 'Google Fonts und Tracking laden vor der Einwilligung.', 'Schrift vom eigenen Server, Videos erst nach Klick, eigene Karte statt Google Maps.'],
      ['Ladezeit', 'jQuery, mehrere Plugins und reCAPTCHA (≈ 350 KB) auf jeder Seite.', '<b>1,3 kB</b> JavaScript beim ersten Laden — alles Weitere nur bei Bedarf.'],
    ],
  },

  split: { before: 'Vorher', after: 'Nachher', capBefore: 'Viele Botschaften gleichzeitig.', capAfter: 'Ein Satz. Ein echter Kunde. Ein nächster Schritt.' },

  sun: {
    eyebrow: 'II · Haltung',
    title: 'Der Punkt ist die Sonne.',
    text: 'Aus dem Punkt im Logo wird das einzige Akzentzeichen der Website. Er markiert, was wichtig ist — und sonst nichts.',
  },

  principles: {
    eyebrow: 'Vier Prinzipien',
    title: 'Einfach. Praktisch. Durchdacht.',
    items: [
      ['Klarheit vor Effekt', 'Jeder Abschnitt beantwortet eine Frage. Was nicht hilft, kommt nicht auf die Seite.'],
      ['Ruhig und hochwertig', 'Viel Weißraum, eine Schrift, eckige Formen, ein einziger Akzent.'],
      ['Ehrlich und konkret', 'Echte Zahlen, echte Kunden, echte Region. Nichts erfunden.'],
      ['Für Menschen gemacht', 'Zuerst fürs Handy gestaltet, gut lesbar, auch per Tastatur bedienbar.'],
    ],
  },

  imagery: {
    eyebrow: 'Bildwelt',
    title: 'Licht, echte Häuser, verständliche Technik.',
    text: 'Großzügige Bilder mit ruhigem Himmel und klarer Technik. Projekte, Team und Kunden zeigen wir nur echt — keine Stockfotos fremder Anlagen, keine KI-Menschen.',
    caption: 'Leistungsbilder: illustrativ · Film und Kundenvideos: echte Nobil-Kunden',
  },

  logo: {
    eyebrow: 'III · Identität',
    title: 'Geschärft, nicht neu erfunden.',
    text: 'Gleiche Form, gleiche Farben, saubere Vektoren — dazu eine Version für dunkle Flächen und ein App-Icon.',
    labels: ['Standard', 'Auf Dunkel', 'App-Icon'],
    rules: ['Schutzraum = Durchmesser des Punkts', 'Mindestens 80 px am Bildschirm, 25 mm im Druck', 'Der Punkt ist immer orange', 'Nie verzerren, umfärben oder auf Orange setzen'],
  },

  colors: {
    eyebrow: 'Farbe',
    title: 'Viel Licht. Ein Akzent.',
    text: 'Alle Textfarben erfüllen WCAG AA. Orange ist nie Fläche, nur Zeichen.',
    swatches: [
      ['Weiß', '#FFFFFF', 'Grundfläche'],
      ['Hellgrau', '#F6F6F5', 'Ruhige Felder'],
      ['Graphit', '#1F2024', 'Schrift, Buttons, dunkle Bühne'],
      ['Grau', '#686A70', 'Nebentext'],
      ['Sonne', '#EF7830', 'Der Akzent'],
      ['Orange-Text', '#B04A12', 'Kennzahlen'],
    ],
    contrast: [['16,3 : 1', 'Graphit auf Weiß'], ['5,4 : 1', 'Grau auf Weiß'], ['5,5 : 1', 'Orange-Text auf Weiß']],
  },

  type: {
    eyebrow: 'Typografie',
    title: 'Eine Schrift. Klare Hierarchie.',
    text: 'Geist — modern, technisch, sehr gut lesbar. Eleganz entsteht durch Größe und feine Strichstärke, nicht durch Fettdruck.',
    local: 'Vom eigenen Server geladen — keine Verbindung zu Google.',
    specimen: [
      ['Display · Light', 'Ihr komplettes Energiesystem.'],
      ['Überschrift · Light', 'Nobil Solar Lösungen'],
      ['Text · Regular', 'Ganzheitliche Energielösungen aus einer Hand: Solaranlagen, Stromspeicher, Wärmepumpen, Klimaanlagen und Wallboxen.'],
    ],
    weights: ['Light 300', 'Regular 400', 'Medium 500'],
  },

  form: {
    eyebrow: 'Form & Details',
    title: 'Eckig, präzise, ruhig.',
    text: 'Keine runden Ecken, feine Linien, ein „+“ als Einladung zum Klicken. Rund ist nur, was wirklich rund ist: die Sonne.',
    labels: ['Buttons', 'Auf Dunkel', 'Plus & Pfeile', 'Auswahl', 'Eingabe', 'Fortschritt & Kennzeichnung', 'Fragen & Antworten'],
  },

  wow: {
    eyebrow: 'IV · Momente',
    title: 'Ein großer Moment pro Seite. Der Rest bleibt ruhig.',
    tiles: [
      ['Startseite', 'Die Region leuchtet von Augsburg aus'],
      ['Photovoltaik', 'Ein Tag mit Ihrer Solaranlage, in 3D'],
      ['Leistungen', 'Jede Leistung mit eigener Bühne'],
      ['Projekte', 'Echte Projekte auf der Karte'],
      ['Ratgeber', 'Eine Zahl, die hängen bleibt'],
      ['404', 'Die Sonne als Null'],
    ],
    note: 'Jede Animation respektiert „Bewegung reduzieren“ — der Inhalt bleibt immer lesbar.',
  },

  hero: {
    eyebrow: 'V · Die Seiten — Startseite',
    title: 'Der erste Eindruck: ein echter Kunde.',
    text: 'Statt Stockfoto ein Film bei einem Nobil-Kunden. Darüber ein Panel mit den wichtigsten Gründen — vom ersten Blick an sichtbar.',
    points: ['Ein Hauptbutton: „Kostenlose Beratung“', 'Telefon immer im Kopf der Seite', '4,9 Sterne bei Google, sofort sichtbar'],
  },

  explorer: {
    eyebrow: 'Startseite — Leistungen',
    title: 'Sechs Leistungen. Ein Haus.',
    text: 'Ein Klick auf ein „+“ zeigt die Leistung daneben: Bild, Kennzahl, Link. Wer das Haus versteht, versteht das System.',
  },

  region: {
    eyebrow: 'Startseite — Wow-Moment',
    title: 'Die Region leuchtet von Augsburg aus.',
    text: 'Beim Scrollen breiten sich die Punkte über Bayern und Baden-Württemberg aus. Jeder orange Pin ist ein echter Kunde mit Video.',
  },

  structure: {
    eyebrow: 'Startseite — Aufbau',
    title: 'Acht Abschnitte. Jeder beantwortet eine Frage.',
    items: [
      ['Einstieg', 'Wer ist Nobil?'],
      ['Leistungen', 'Was bekomme ich?'],
      ['Der erste Schritt', 'Wie fange ich an?'],
      ['Kundenstory', 'Wem hat es geholfen?'],
      ['Region', 'Seid ihr in meiner Nähe?'],
      ['Zahlen', 'Kann ich euch vertrauen?'],
      ['Systemberechnung', 'Was passt zu meinem Haus?'],
      ['FAQ & Kontakt', 'Und wenn ich noch Fragen habe?'],
    ],
  },

  day: {
    eyebrow: 'Photovoltaik — Wow-Moment',
    title: 'Ein Tag mit Ihrer Solaranlage.',
    text: 'Beim Scrollen läuft der Tag über das 3D-Haus. Die Energie fließt sichtbar dorthin, wo sie gebraucht wird.',
    stops: [
      ['Mittags', 'Sparen', 'Solarstrom für Haus, Speicher und Wärmepumpe.'],
      ['Nachmittags', 'Elektromobilität', 'Das Auto lädt mit eigener Sonne.'],
      ['Abends', 'Speicher', 'Der Speicher übernimmt das Haus.'],
      ['Stromausfall', 'Zuverlässigkeit', 'Notstrom hält das Haus am Netz.'],
    ],
  },

  services: {
    eyebrow: 'Leistungsseiten',
    title: 'Ein System. Acht Leistungsseiten.',
    text: 'Gleicher klarer Aufbau, eigenes Bild, eigene Kennzahlen — für alle sechs Leistungen und die Stadtseiten München.',
    names: ['Photovoltaik', 'Stromspeicher', 'Wärmepumpe', 'Wallbox', 'Klimaanlage', 'Energiemanagement'],
  },

  stages: {
    eyebrow: 'Leistungsseiten — eigene Bühne',
    title: 'Jede Leistung bekommt ihren eigenen Moment.',
    tiles: [
      ['Stromspeicher', 'Ladestand im Lauf des Tages'],
      ['Wärmepumpe', 'Aus Luft und Strom wird Wärme'],
      ['Wallbox', 'Das Auto lädt mit Sonne'],
      ['Klimaanlage', '365 Tage Wohlfühlklima'],
      ['Energiemanagement', 'Rund um die Uhr gesteuert'],
      ['München', 'Projekte und Kunden vor Ort'],
    ],
  },

  people: {
    eyebrow: 'Über uns & Kontakt',
    title: 'Menschen, Adresse, ein Anruf.',
    text: 'Über uns zeigt Team, Partner und Siegel. Kontakt bündelt Telefon, WhatsApp und E-Mail auf einer dunklen Bühne — das Formular liegt direkt daneben.',
    labels: ['Über uns', 'Kontakt'],
  },

  projects: {
    eyebrow: 'Projekte',
    title: 'Echte Anlagen. Auf der Karte.',
    text: 'Jedes Projekt ist ein Pin in Bayern und Baden-Württemberg. Ein Klick öffnet Ort, Zitat und das Video des Kunden.',
    labels: ['Projektübersicht', 'Einzelprojekt'],
  },

  guide: {
    eyebrow: 'Ratgeber',
    title: 'Eine Zahl, die hängen bleibt.',
    text: 'Jeder Artikel bekommt seine Schlüsselzahl — aus dem eigenen Text. Im Artikel führen Kapitelleiste, Inhaltsverzeichnis und die Sonne als Lesefortschritt.',
    labels: ['Übersicht', 'Artikel'],
  },

  mobile: {
    eyebrow: 'Mobil',
    title: 'Zuerst fürs Handy gestaltet.',
    text: 'Jede Seite ist auf 375, 768 und 1440 px geprüft — ohne seitliches Scrollen, mit großen Tippflächen.',
    names: ['Startseite', 'Photovoltaik', 'Systemberechnung', 'Kontakt', 'Ratgeber'],
  },

  funnel: {
    eyebrow: 'VI · Vom Besuch zur Anfrage',
    title: 'Jeder Schritt führt zur Anfrage.',
    steps: [
      ['Ankommen', 'Klare Botschaft, ein Hauptbutton, Telefon im Kopf.'],
      ['Verstehen', 'Haus-Explorer und Leistungsseiten erklären das System.'],
      ['Vertrauen', 'Kundenvideos, 4,9 Sterne, Region und Zahlen.'],
      ['Erste Frage', 'Die Systemberechnung beginnt direkt auf der Seite.'],
      ['Anfrage', 'Fünf kurze Schritte, die Antworten bleiben erhalten.'],
      ['Danke', 'Klare Bestätigung und die nächsten Schritte.'],
    ],
    note: 'Telefon und WhatsApp sind auf jeder Seite direkt erreichbar.',
  },

  trust: {
    eyebrow: 'Vertrauen',
    title: 'Vertrauen entsteht durch echte Zahlen.',
    numbers: [['4,9', 'Bewertung bei Google'], ['600+', 'realisierte Anlagen'], ['80 %', 'weniger Stromkosten', 'bis zu'], ['15+', 'Experten im Team']],
    facts: ['6 echte Kundenvideos', '15 Herstellerpartner', 'Herstellergarantien ab 15 Jahren', 'Angebot innerhalb eines Werktags'],
    note: 'Alle Zahlen stammen von der bisherigen Website — nichts erfunden.',
  },

  tech: {
    eyebrow: 'VII · Technik',
    title: 'Schnell, barrierearm, datensparsam.',
    cols: [
      ['Leistung', ['1,3 kB JavaScript beim ersten Laden', '≈ 40 kB CSS — Budget 60 kB', 'Layout-Verschiebung ≤ 0,01 — Ziel unter 0,05', '3D und Videos laden erst bei Bedarf']],
      ['Datenschutz', ['Schrift vom eigenen Server', 'YouTube erst nach Klick (youtube-nocookie)', 'Eigene Karte statt Google Maps', 'Tracking nur nach Einwilligung — in WordPress']],
      ['SEO & Zugang', ['Alle Adressen (URLs) bleiben gleich', 'Eine H1 pro Seite, saubere Überschriften', 'Alt-Texte auf Deutsch, Kontrast nach WCAG AA', 'Tastatur und „Bewegung reduzieren“ unterstützt']],
    ],
    note: 'Automatisch geprüft: 22 Seiten × 4 Durchläufe (375, 768, 1440 px und reduzierte Bewegung) — ohne Fehler.',
  },

  next: {
    eyebrow: 'Freigabe',
    title: 'Mit Ihrer Freigabe geht es in die Umsetzung.',
    steps: [
      ['Erledigt', 'Konzept & Prototyp', 'Designsystem und 32 Seiten als klickbarer Prototyp.'],
      ['Als Nächstes', 'WordPress', 'Neues Theme „nobil-v2“ mit denselben Inhalten und Adressen. Das alte Theme bleibt als Rückfallebene.'],
      ['Danach', 'Test & Start', 'Alle Geräte und Browser, Formulare, Datenschutz — Start mit vollständigem Backup.'],
    ],
    needsTitle: 'Was wir von Nobil brauchen',
    needs: ['Echte Fotos von Projekten und Team', 'Rollen im Team und Daten je Projekt (kWp, Speicher)', 'Freigabe der neuen Texte (markiert mit „NEU“)', 'Pflichtangaben fürs Impressum (Geschäftsführung)'],
  },

  back: { thanks: 'Danke' },
};
