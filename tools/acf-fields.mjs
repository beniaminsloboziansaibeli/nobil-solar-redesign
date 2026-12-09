// ACF field groups of the theme nobil-v2 → theme/nobil-v2/acf-json/*.json (task 4.3).
// Hand-written ACF JSON is thousands of lines; this file is the readable source. Edit here, run `node tools/acf-fields.mjs`.
// Keys are derived from the field path (stable across runs), so saved content keeps its fields when a group changes.
//
// Data model (user 2026-10-26: variant B „flexible content"): pages and service pages (CPT product) share ONE section
// builder `nb_sections` — every prototype section is a layout the editor can add, remove and reorder. Records
// (projects, blog posts) keep fixed fields. All top-level names start with `nb_`, so the old theme's fields on the same
// posts stay untouched (rollback); the old groups are hidden while nobil-v2 is active (inc/acf.php).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'theme/nobil-v2/acf-json');

// ---------- field helpers: (name, label, extra) → partial field; keys are filled in by build() ----------
const base = (type, name, label, extra = {}) => ({ type, name, label, ...extra });
const text = (name, label, extra) => base('text', name, label, extra);
const area = (name, label, extra) => base('textarea', name, label, { rows: 3, new_lines: '', ...extra });
const rich = (name, label, extra) => base('wysiwyg', name, label, { tabs: 'all', toolbar: 'basic', media_upload: 0, ...extra });
const image = (name, label, extra) => base('image', name, label, { return_format: 'id', preview_size: 'medium', library: 'all', ...extra });
const file = (name, label, extra) => base('file', name, label, { return_format: 'id', library: 'all', ...extra });
const link = (name, label, extra) => base('link', name, label, { return_format: 'array', ...extra });
const url = (name, label, extra) => base('url', name, label, extra);
const email = (name, label, extra) => base('email', name, label, extra);
const num = (name, label, extra) => base('number', name, label, extra);
const bool = (name, label, extra) => base('true_false', name, label, { ui: 1, default_value: 0, ...extra });
const select = (name, label, choices, extra) => base('select', name, label, { choices, default_value: Object.keys(choices)[0], return_format: 'value', ui: 0, allow_null: 0, ...extra });
const posts = (name, label, postTypes, extra) => base('relationship', name, label, { post_type: postTypes, filters: ['search'], return_format: 'id', ...extra });
const post = (name, label, postTypes, extra) => base('post_object', name, label, { post_type: postTypes, return_format: 'id', allow_null: 1, ui: 1, ...extra });
const gallery = (name, label, extra) => base('gallery', name, label, { return_format: 'id', preview_size: 'medium', library: 'all', ...extra });
const group = (name, label, sub, extra) => base('group', name, label, { layout: 'block', sub_fields: sub, ...extra });
const list = (name, label, sub, extra) => base('repeater', name, label, { layout: 'block', button_label: 'Eintrag hinzufügen', sub_fields: sub, ...extra });
const tab = (label) => ({ type: 'tab', name: '', label, placement: 'top', endpoint: 0 });
const fold = (label) => ({ type: 'accordion', name: '', label, open: 0, multi_expand: 1, endpoint: 0 });
const w = (width, field) => ({ ...field, wrapper: { width: String(width), class: '', id: '' } });
const help = (instructions, field) => ({ ...field, instructions });

// repeated building blocks
const crumb = () => help('Leer = Seitentitel', text('crumb', 'Name im Brotkrümelpfad'));
const pageHead = () => [w(30, text('eyebrow', 'Dachzeile')), w(70, text('title', 'Überschrift (H1)')), area('lead', 'Einleitung'), crumb()];
const head = (eyebrow = true) => [...(eyebrow ? [w(30, text('eyebrow', 'Dachzeile'))] : []), w(eyebrow ? 70 : 100, text('title', 'Überschrift (H2)')), area('intro', 'Einleitung')];
const keyFigure = () => [w(15, text('pre', 'Vorsatz', { placeholder: 'bis zu' })), w(15, text('num', 'Zahl', { placeholder: '22' })), w(15, text('unit', 'Einheit', { placeholder: ' kW' })), w(40, text('label', 'Beschriftung')), w(15, bool('star', 'Sterne'))];
const SERVICES = { '': '– keine –', pv: 'Photovoltaik', battery: 'Stromspeicher', heatpump: 'Wärmepumpe', ac: 'Klimaanlage', wallbox: 'Wallbox', management: 'Energiemanagement' };
const HIDE = help('Inhalt bleibt gespeichert, erscheint aber nicht auf der Seite.', bool('hide', 'Abschnitt ausblenden'));
const mediaId = help('Nur solange kein Foto da ist: ID aus docs/MEDIA.md (z. B. S5) – zeigt einen Platzhalter.', text('media_id', 'Platzhalter-ID'));

// brand logos the theme ships (inc/sections.php nobil_partner_list)
const BRAND_LOGOS = { 'aiko.svg': 'AIKO', 'bauer-solar.svg': 'BAUER Solar', 'heckert-solar.svg': 'Heckert Solar', 'bosch.svg': 'Bosch', viessmann: 'Viessmann', dvi: 'DVI', fronius: 'Fronius', buderus: 'Buderus', 'daikin.svg': 'Daikin', midea: 'Midea', solax: 'SolaX Power', smartfox: 'SMARTFOX', sigenergy: 'Sigenergy (Schriftzug, kein Logo)' };

// ---------- the section builder: one layout per prototype section ----------
const LAYOUTS = [
  ['hero_home', 'Hero · Startseite (Film + Kacheln)', [
    tab('Film'),
    w(30, text('eyebrow', 'Dachzeile')), w(70, text('title', 'Überschrift (H1)')), area('lead', 'Einleitung'),
    w(50, link('button', 'Button')), w(25, file('video', 'Video (MP4, Desktop)', { mime_types: 'mp4' })), w(25, file('video_mobile', 'Video (MP4, Handy)', { mime_types: 'mp4' })),
    image('poster', 'Standbild (vor dem Video, reduzierte Bewegung)'),
    tab('Kacheln'),
    group('tile_brands', 'Kachel „Komponenten“', [w(50, text('title', 'Titel')), w(50, text('text', 'Text')), image('image', 'Produktbild')]),
    group('tile_savings', 'Kachel „Kosten“', [...keyFigure().slice(0, 3), w(55, text('title', 'Titel')), area('text', 'Text')]),
    group('tile_app', 'Kachel „App“', [w(50, text('title', 'Titel')), w(50, text('text', 'Text'))]),
    group('tile_hand', 'Kachel „Aus einer Hand“', [w(50, text('title', 'Titel')), w(50, link('link', 'Link')), area('text', 'Text')]),
    help('Bewertung und Siegel kommen aus „Nobil – Einstellungen“.', { type: 'message', name: '', label: 'Kachel „Vertrauen“', message: 'Automatisch: Google-Bewertung + Mitgliedschaften.', new_lines: '', esc_html: 0 }),
  ], { max: 1 }],
  ['hero_page', 'Hero · Seite (Foto oder hell)', [
    w(30, select('style', 'Darstellung', { photo: 'Foto (Vollbild, Header transparent)', light: 'Hell (Bild rechts)' })),
    w(30, text('eyebrow', 'Dachzeile')), w(40, text('title', 'Überschrift (H1)')), area('lead', 'Einleitung'),
    crumb(),
    help('Nur „Hell“ und ohne Bild: Karte Bayern + Baden-Württemberg mit Augsburg statt Bild/Platzhalter', bool('map', 'Karte statt Bild')),
    w(40, image('image', 'Bild')), w(20, help('Horizontaler Bildausschnitt auf dem Handy, z. B. 66%', text('focus', 'Bildfokus', { placeholder: '50%' }))), w(20, text('image_alt', 'Alt-Text (wenn abweichend)')), w(20, mediaId),
    w(50, help('Leer = „Kostenlose Beratung“ → Systemberechnung', link('button', 'Button'))), w(50, bool('phone', '„oder anrufen“ neben dem Button', { default_value: 1 })),
    list('facts', 'Kennzahlen unter dem Hero', keyFigure(), { max: 3, layout: 'table' }),
  ], { max: 1 }],
  ['hero_intro', 'Hero · schlicht (Titel + Text)', pageHead(), { max: 1 }],
  ['services_explorer', 'Leistungen · Haus-Explorer', [
    ...head(),
    help('Die Leistungen (Name, Kennzahl, Bild, Link) kommen aus „Nobil – Einstellungen → Leistungen“.', { type: 'message', name: '', label: 'Inhalt', message: 'Automatisch aus den Einstellungen.', new_lines: '', esc_html: 0 }),
  ], { max: 1 }],
  ['energy_flow', 'Energiefluss (Animation)', [
    w(30, select('theme', 'Szene', { pv: 'Photovoltaik (Haus)', battery: 'Stromspeicher', heat: 'Wärmepumpe', climate: 'Klimaanlage', charge: 'Wallbox', hub: 'Energiemanagement', street: 'Notstrom (Straße)' })),
    w(70, text('eyebrow', 'Dachzeile')), text('title', 'Überschrift (H2)'), area('intro', 'Einleitung'),
    help('Nur Szene „Klimaanlage“: das Innengerät (freigestellt)', image('image', 'Gerät')),
    list('stops', 'Stationen (Tageszeiten)', [
      w(25, text('time', 'Zeit', { placeholder: 'Mittags' })), w(75, text('title', 'Titel')), area('text', 'Text'),
      w(60, help('Ein Punkt pro Zeile', area('list', 'Stichpunkte'))), w(40, link('link', 'Link')),
      fold('Animation (technisch)'),
      w(20, help('Eindeutig, ohne Leerzeichen', text('id', 'ID'))), w(20, help('high · low · down · …', text('sun', 'Sonne/Zustand'))), w(15, num('level', 'Füllstand %', { min: 0, max: 100 })),
      w(30, text('state', 'Statustext')), w(15, bool('grid_off', 'Netz aus')),
      help('Leerzeichen-getrennt, z. B. pv-hme pv-batt', text('flows', 'Energieflüsse')),
    ], { min: 1, max: 5, collapsed: 'field_title' }),
  ]],
  ['reasons', 'Gründe (nummerierte Punkte)', [...head(), list('items', 'Punkte', [w(40, text('title', 'Titel')), w(60, area('text', 'Text'))], { layout: 'table' })]],
  ['local', 'Vor Ort (Stadtseite: Karte + Kundenstimme)', [
    w(25, text('city', 'Stadt')), w(25, text('eyebrow', 'Dachzeile')), w(50, text('title', 'Überschrift (H2)')), area('text', 'Text'),
    w(40, post('project', 'Kundenstimme (Projekt)', ['project'])), w(30, num('lat', 'Breitengrad', { step: 'any' })), w(30, num('lon', 'Längengrad', { step: 'any' })),
  ]],
  ['steps', 'Ablauf · So arbeiten wir', [
    w(30, text('eyebrow', 'Dachzeile', { default_value: 'So arbeiten wir' })), w(70, text('title', 'Überschrift (H2)')),
    group('first', 'Schritt 1 (startet die Systemberechnung)', [
      w(40, text('title', 'Titel')), w(30, help('Leer = Leistungen zum Anklicken', text('action', 'Button-Text'))), w(30, text('tag', 'Hervorhebung', { placeholder: 'Angebot innerhalb von 1–2 Werktagen' })), area('text', 'Text'),
    ]),
    list('next', 'Weitere Schritte', [w(25, text('tag', 'Hinweis oben')), w(25, text('title', 'Titel')), w(50, area('text', 'Text'))], { layout: 'table' }),
    help('Leer = Standard-Hinweis aus den Einstellungen', area('note', 'Hinweis unter den Schritten')),
  ]],
  ['products', 'Produkte · Modellreihe', [
    text('title', 'Überschrift (H2)'), help('Ein Absatz pro Zeile', area('intro', 'Einleitung')),
    w(70, help('Optional: Stimmungsfoto neben der Überschrift', image('photo', 'Foto'))), w(30, text('photo_pos', 'Bildausschnitt', { placeholder: '50% 26%' })),
    list('models', 'Modelle', [
      w(30, text('brand', 'Hersteller · Modell')), w(40, text('name', 'Name')), w(30, image('image', 'Produktbild (freigestellt)')),
      help('Nur Nahaufnahmen ohne freien Hintergrund', bool('fill', 'Foto füllt die Fläche')),
      ...keyFigure().slice(0, 4), area('text', 'Text (statt Stichpunkten)'),
      help('Ein Punkt pro Zeile', area('facts', 'Stichpunkte', { rows: 4 })),
    ], { collapsed: 'field_name' }),
    w(40, text('rest_title', 'Überschrift weitere Systeme')),
    list('rest', 'Weitere Systeme (Kennzahlen-Reihe)', [...keyFigure().slice(0, 4), w(40, text('name', 'Name')), w(60, area('text', 'Text')), help('Ein Punkt pro Zeile', area('facts', 'Stichpunkte', { rows: 3 }))], { collapsed: 'field_name' }),
    area('more', 'Weitere Hersteller (Text)'),
    help('Leer = Standard-Hinweis aus den Einstellungen', area('note', 'Hinweis')),
    text('cta', 'Button-Text (springt zur Systemberechnung)', { default_value: 'Kostenlose Beratung' }),
  ]],
  // E „Marken" (user 2026-11-12; heat pumps 2026-11-13): 2–4 brands, their models inside — figures from the manufacturer only.
  // A model's data = free rows (label/value) shown in the card and/or the comparison table, so PV modules and heat pumps share it.
  ['products_brands', 'Produkte · Marken', [
    tab('Kopf'),
    // 3c.4 ✓ user 2026-11-17: I „Bento“ (lead product) + H „Split“ bands for the other brands, directly under the hero
    help('„Empfehlung“: ein Hauptprodukt als Kachel-Raster (Tab „Empfehlung“), die weiteren Marken als breite Bänder.', select('display', 'Darstellung', { cards: 'Karten (Marken nebeneinander)', showcase: 'Empfehlung + Marken als Bänder' })),
    text('title', 'Überschrift (H2)'), help('Ein Absatz pro Zeile', area('intro', 'Einleitung')),
    w(70, help('Optional, nur „Karten“: Stimmungsfoto neben der Überschrift', image('photo', 'Foto'))), w(30, text('photo_pos', 'Bildausschnitt', { placeholder: '50% 26%' })),
    tab('Marken'),
    list('brands', 'Marken (2–3)', [
      w(25, select('logo', 'Logo', BRAND_LOGOS)), w(25, text('name', 'Name')),
      w(50, text('tech', 'Technik (Dachzeile)', { placeholder: 'N-Typ ABC-Zellen · 3. Generation' })),
      text('profile', 'Profil (Überschrift H3)'),
      help('Ein Punkt pro Zeile', area('facts', 'Vorteile der Marke', { rows: 5 })),
      w(20, help('Nur „Empfehlung“: Position in der Modellliste, leer = 1', num('lead', 'Hauptmodell', { min: 1 }))),
      w(50, help('Nur „Empfehlung“: Foto im Einsatz für das Band (sonst das Produktbild)', image('ambient', 'Stimmungsfoto'))),
      w(30, text('ambient_pos', 'Bildausschnitt', { placeholder: '30%' })),
      list('models', 'Modelle (ab 2 Modellen erscheinen Reiter)', [
        w(30, text('name', 'Modell')), w(20, help('Leer = Modellname', text('tab', 'Reiter-Text'))), w(20, text('short', 'Kurzbezeichnung', { placeholder: 'Kompakt' })),
        w(30, url('sheet', 'Datenblatt (Link zum PDF des Herstellers)')),
        w(40, image('image', 'Produktbild (freigestellt)')), w(40, help('Optional, z. B. bifaziale Module', image('back', 'Rückseite'))),
        w(20, help('Nur für Fotos mit eigenem Hintergrund', bool('fill', 'Foto füllt die Fläche'))),
        ...keyFigure().slice(0, 4),
        list('specs', 'Daten (Karte und/oder Vergleichstabelle)', [
          w(30, text('label', 'Bezeichnung')), w(20, help('Kürzer für die Karte; leer = Bezeichnung', text('card_label', 'Bezeichnung in der Karte'))),
          w(30, text('value', 'Wert')), w(10, bool('card', 'Karte')), w(10, bool('table', 'Tabelle')),
        ], { layout: 'table', button_label: 'Zeile hinzufügen' }),
      ], { collapsed: 'field_name' }),
      // „Duel“ (user 2026-11-19): two models compared instead of model tabs — switchable here (previous version = off)
      group('duel', 'Vergleich der zwei Modelle (statt Reiter)', [
        help('Nur bei genau 2 Modellen. Aus = die Modelle erscheinen wie bisher als Reiter.', bool('show', 'Vergleich anzeigen')),
        w(50, text('title', 'Überschrift (H3)', { placeholder: 'Vitocal 250-A oder 150-A?' })),
        help('Pro Zeile: Vorteil, Messgröße, Wert Modell 1 (gewinnt), Hinweis zum Vorteil, Wert Modell 2', list('rows', 'Zeilen', [
          w(15, text('claim', 'Vorteil', { placeholder: 'Leiser' })), w(25, text('label', 'Messgröße', { placeholder: 'Schallleistung außen (ErP)' })),
          w(20, text('a', 'Modell 1')), w(20, text('note', 'Hinweis', { placeholder: 'bis zu 5 dB(A) weniger' })), w(20, text('b', 'Modell 2')),
        ], { layout: 'table', button_label: 'Zeile hinzufügen', max: 4 })),
        help('Ein Punkt pro Zeile', area('both', 'Beide Modelle haben', { rows: 3 })),
        area('summary', 'Fazit (ein Satz)'),
      ], { conditional_logic: 0 }),
    ], { collapsed: 'field_name' }),
    tab('Empfehlung'),
    help('Nur bei Darstellung „Empfehlung“.', { type: 'message', name: '', label: 'Empfehlung', message: 'Das Hauptprodukt als Kachel-Raster unter dem Hero; die anderen Marken folgen als Bänder.', new_lines: '', esc_html: 0 }),
    w(30, text('sc_eyebrow', 'Dachzeile', { default_value: 'Unsere Empfehlung' })),
    w(25, select('look', 'Look', { light: 'Hell', dark: 'Dunkel', pano: 'Panorama', hot: 'Hell + Hotspots' })),
    w(25, help('Weitere Marken: Modelle als Reiter (oder Vergleich, wenn eingeschaltet)', bool('models_tabs', 'Modell-Reiter'))),
    w(20, bool('over_left', 'Titel links im Foto', { default_value: 1 })),
    w(25, help('Position in der Markenliste', num('lead_brand', 'Marke', { min: 1, default_value: 1 }))),
    w(25, help('Leer = Hauptmodell der Marke', num('lead_model', 'Modell', { min: 1 }))),
    w(50, text('ask', 'Frage in der Kontakt-Kachel', { placeholder: 'Passt … zu Ihrem Haus?' })),
    list('tiles', 'Kacheln (Reihenfolge = Raster)', [
      w(15, select('type', 'Art', { img: 'Foto', num: 'Kennzahl', badge: 'Hinweis', cta: 'Kontakt' })),
      w(15, select('size', 'Größe', { '': 'normal', hero: 'Hauptfoto', tall: 'hoch', wide: 'breit', wider: 'breiter' })),
      w(10, bool('cut', 'Freigestellt')), w(10, bool('dark', 'Dunkel')), w(15, text('pos', 'Bildausschnitt')),
      w(35, image('image', 'Foto')),
      w(30, text('caption', 'Bildunterschrift')),
      ...keyFigure().slice(0, 4),
      w(30, text('title', 'Hinweis: Titel')), w(70, text('text', 'Hinweis: Text')),
    ], { button_label: 'Kachel hinzufügen' }),
    help('Nur Look „Hell + Hotspots“: Punkte auf dem Hauptfoto (x/y in %)', list('hotspots', 'Hotspots', [
      w(10, text('x', 'x', { placeholder: '50%' })), w(10, text('y', 'y', { placeholder: '50%' })), w(25, text('title', 'Titel')), w(55, text('text', 'Text')),
    ], { layout: 'table', max: 4, button_label: 'Punkt hinzufügen' })),
    tab('Ergänzung'),
    group('extra', 'Ergänzung unter den Marken (optional, z. B. Fronius Ohmpilot)', [
      w(25, select('logo', 'Logo', { '': '– keine –', ...BRAND_LOGOS })), w(25, text('name', 'Hersteller')), w(50, text('eyebrow', 'Dachzeile')),
      w(50, text('title', 'Titel')), w(50, image('image', 'Produktbild')), area('text', 'Text'),
      help('Ein Punkt pro Zeile', area('facts', 'Stichpunkte', { rows: 3 })),
    ]),
    tab('Auswahlhilfe & Tabelle'),
    text('guide_title', 'Überschrift Auswahlhilfe', { default_value: 'Welches Modul passt zu Ihrem Dach?' }),
    list('guide', 'Auswahlhilfe (leer = ausgeblendet)', [w(35, text('when', 'Situation')), w(30, text('pick', 'Empfehlung')), w(35, text('why', 'Begründung'))], { layout: 'table' }),
    help('Gleich bei allen Modellen – eine Zeile unter der Tabelle', area('table_common', 'Gemeinsame Werte')),
    area('table_note', 'Quelle unter der Vergleichstabelle', { default_value: 'Angaben laut Datenblatt des Herstellers. Änderungen vorbehalten.' }),
    help('Leer = Standard-Hinweis aus den Einstellungen', area('note', 'Hinweis')),
    text('cta', 'Button-Text (springt zur Systemberechnung)', { default_value: 'Kostenlose Beratung' }),
  ]],
  // Notstrom (2026-11-13): photo-led details row + the open model table
  ['features', 'Details mit Fotos', [
    text('title', 'Überschrift (H2)'),
    list('items', 'Punkte (Foto, Titel, Text)', [w(30, image('image', 'Foto (3:2)')), w(30, text('title', 'Titel')), w(40, area('text', 'Text'))], { max: 6, collapsed: 'field_title' }),
  ]],
  ['models', 'Modelle · Vergleichstabelle', [
    text('title', 'Überschrift (H2)'), area('intro', 'Einleitung'),
    help('Eine Spalte pro Modell', list('cols', 'Modelle (Spalten)', [w(60, text('name', 'Modell')), w(40, text('meta', 'Zusatz (z. B. Einphasig)'))], { layout: 'table', button_label: 'Modell hinzufügen' })),
    help('Werte in der Reihenfolge der Modelle, getrennt mit „|“', list('rows', 'Zeilen', [w(30, text('label', 'Bezeichnung')), w(70, text('values', 'Werte', { placeholder: '12 kW | 30 kW | …' }))], { layout: 'table', button_label: 'Zeile hinzufügen' })),
    area('note', 'Hinweis unter der Tabelle'), w(50, url('sheet', 'Datenblätter (Link zum Hersteller)')),
  ]],
  // Wallbox (2026-11-15): Steckdose vs. Wallbox (bar = kW) + one product photo beside general criteria
  ['compare', 'Vergleich (Balken)', [
    ...head(), w(50, text('unit', 'Spalte rechts', { default_value: 'Strom für 100 km Reichweite' })),
    help('Balkenlänge = kW im Verhältnis zum größten Wert', list('rows', 'Zeilen', [
      w(25, text('name', 'Name')), w(30, text('note', 'Zusatz')), w(10, num('kw', 'kW (Zahl)', { step: 'any' })), w(10, text('kw_label', 'kW (Text)', { placeholder: '11 kW' })),
      w(15, text('time', 'Wert rechts')), w(10, bool('best', 'Empfohlen')),
    ], { layout: 'table', button_label: 'Zeile hinzufügen' })),
    area('footnote', 'Fußnote'),
  ]],
  ['spotlight', 'Ein Produktfoto + Kriterien', [
    ...head(), w(50, image('image', 'Produktfoto (freigestellt)')), w(50, help('Nur ohne Produktname', text('caption', 'Bildunterschrift', { placeholder: 'Beispiel: …' }))),
    w(50, text('product_name', 'Produktname unter dem Foto')), w(50, help('Ein Punkt pro Zeile', area('product_facts', 'Stichpunkte zum Produkt'))),
    list('items', 'Kriterien', [w(35, text('title', 'Titel')), w(65, area('text', 'Text'))], { layout: 'table' }),
    area('brands', 'Text unter den Kriterien'),
    text('cta', 'Button-Text (springt zur Systemberechnung)', { default_value: 'Kostenlose Beratung' }),
  ]],
  // Energiemanagement around SMARTFOX (✓ user 2026-11-19 A „Drei Hebel“): levers → product → § 14a, directly under the hero
  ['ems_levers', 'Energiemanagement · Drei Hebel', [
    ...head(),
    list('items', 'Hebel', [w(30, text('title', 'Titel')), w(50, area('text', 'Text')), w(20, help('Ein Gerät pro Zeile', area('uses', 'Gesteuert')))], { layout: 'table', max: 4 }),
  ]],
  ['ems_product', 'Energiemanagement · Produkt (Foto + Fakten)', [
    ...head(),
    w(50, image('image', 'Foto')), w(25, text('image_pos', 'Bildausschnitt', { placeholder: '48% 70%' })), w(25, select('logo', 'Logo', { '': '– keine –', ...BRAND_LOGOS })),
    w(50, text('brand', 'Hersteller · Modell')), w(50, text('source', 'Quelle unter dem Foto')),
    help('Ein Punkt pro Zeile', area('facts', 'Fakten', { rows: 5 })),
    text('cta', 'Button-Text (springt zur Systemberechnung)', { default_value: 'Kostenlose Beratung' }),
  ]],
  ['ems_14a', 'Energiemanagement · § 14a erklärt', [
    ...head(),
    group('bar', 'Balken (Drosselung)', [
      w(15, num('full', 'kW normal', { step: 0.1 })), w(15, num('min', 'kW mindestens', { step: 0.1 })), w(35, text('full_label', 'Beschriftung normal')), w(35, text('min_label', 'Beschriftung gedrosselt')),
      area('note', 'Text unter dem Balken'),
    ]),
    list('modules', 'Was Sie dafür bekommen', [w(15, text('tag', 'Marke', { placeholder: 'Modul 1' })), w(30, text('title', 'Titel')), w(55, area('text', 'Text'))], { layout: 'table', max: 3 }),
    area('more', 'Zusatz'), area('local', 'Netzbetreiber vor Ort'), text('source', 'Quellen'),
  ]],
  ['benefits', 'Vorteile (vier Gruppen)', [
    w(40, select('source', 'Inhalt', { company: 'Standard „Darauf können Sie sich verlassen“ (Einstellungen)', own: 'Eigene Gruppen' })),
    w(60, text('title', 'Überschrift (H2)', { conditional_logic: [[{ field: 'source', operator: '==', value: 'own' }]] })),
    list('groups', 'Gruppen', [w(40, text('title', 'Titel')), w(60, help('Ein Punkt pro Zeile', area('items', 'Punkte', { rows: 5 })))], {
      layout: 'table', max: 4, conditional_logic: [[{ field: 'source', operator: '==', value: 'own' }]],
    }),
  ]],
  ['customers', 'Kundenstimmen (Videos)', [
    text('title', 'Überschrift (H2)', { default_value: 'Das sagen unsere Kunden' }),
    help('Leer = alle Projekte mit Video, neueste zuerst', posts('projects', 'Projekte (Reihenfolge)', ['project'])),
  ]],
  ['region', 'Region · Karte Bayern & BW', [
    text('title', 'Überschrift (H2)'), area('text', 'Text'),
    list('links', 'Regionale Seiten', [link('link', 'Link')], { layout: 'table', button_label: 'Link hinzufügen' }),
    help('Leer = alle Projekte mit „Auf der Karte zeigen“. Position: Breiten-/Längengrad im Projekt.', posts('projects', 'Kunden auf der Karte', ['project'])),
  ], { max: 1 }],
  ['figures', 'Zahlen', [
    w(40, select('style', 'Darstellung', { visual: 'Sichtbar (mit Grafik)', plinths: 'Sockel' })),
    list('items', 'Zahlen', [
      ...keyFigure().slice(0, 4),
      w(30, select('viz', 'Grafik', { span: 'Spanne (0–25)', bar: 'Balken (%)', dots: 'Punkte (Anzahl)', none: 'keine' })), w(20, text('from', 'von (0–1)')), w(20, text('to', 'bis (0–1)')),
    ], { max: 4 }),
  ], { max: 1 }],
  ['quiz_inline', 'Systemberechnung · Schritte 1–3', [
    w(60, text('title', 'Überschrift (H2)', { default_value: 'Wir starten Ihre persönliche Systemberechnung' })), w(40, select('service', 'Vorauswahl', SERVICES)), area('intro', 'Einleitung'),
  ], { max: 1 }],
  ['quiz_full', 'Systemberechnung · ganze Seite', [w(30, text('eyebrow', 'Dachzeile')), w(70, text('title', 'Überschrift (H1)')), area('intro', 'Einleitung'), crumb()], { max: 1 }],
  ['faq', 'FAQ & Kontakt', [
    text('title', 'Überschrift (H2)', { default_value: 'Häufig gestellte Fragen' }),
    list('items', 'Fragen', [text('question', 'Frage'), rich('answer', 'Antwort')], { collapsed: 'field_question' }),
    bool('contact', 'Kontakt-Kasten daneben', { default_value: 1 }),
    w(50, text('panel_title', 'Titel im Kontakt-Kasten', { default_value: 'Ihre Frage ist nicht dabei?' })), w(50, area('panel_text', 'Text im Kontakt-Kasten')),
  ]],
  ['detail', 'Ausführlich (aufklappbare Texte)', [
    text('title', 'Überschrift (H2)'), area('intro', 'Einleitung'),
    list('items', 'Abschnitte (Titel sichtbar, Text aufklappbar)', [text('title', 'Titel (H3)'), help('Zwischenüberschriften als „Überschrift 4“', rich('content', 'Text', { toolbar: 'full' }))], { collapsed: 'field_title' }),
  ], { max: 1 }],
  ['statement', 'Statement + Lösungen (Über uns)', [
    text('title', 'Überschrift (H2)'), area('statement', 'Statement (groß)'), rich('text', 'Text'),
    w(50, text('links_title', 'Titel der Leistungsliste', { default_value: 'Nobil Solar Lösungen' })), w(50, bool('links', 'Leistungen als Liste daneben', { default_value: 1 })),
  ]],
  ['team', 'Team', [
    ...head(false), w(40, select('style', 'Darstellung', { row: 'Reihe', stage: 'Bühne (Namen anklicken)' })),
    list('members', 'Personen', [w(25, image('photo', 'Porträt (2:3)')), w(15, mediaId), w(30, text('name', 'Name')), w(30, text('role', 'Rolle')), w(80, area('text', 'Text')), w(20, bool('quote', 'als Zitat'))], { collapsed: 'field_name' }),
  ]],
  ['quality', 'Qualität & Partner', [
    text('title', 'Überschrift (H2)'), rich('text', 'Text'),
    w(50, bool('badges', 'Mitgliedschaften zeigen', { default_value: 1 })), w(50, bool('partners', 'Partner-Logos zeigen', { default_value: 1 })),
  ]],
  ['contact', 'Kontakt · Wege, Formular, Standort (mit H1)', [
    ...pageHead(),
    w(50, text('panel_title', 'Titel über dem Formular', { default_value: 'Wir freuen uns auf Ihre Nachricht' })), w(50, area('panel_text', 'Text über dem Formular')),
    w(30, bool('map', 'Standort mit Karte darunter', { default_value: 1 })), w(30, text('map_title', 'Überschrift Standort')), w(40, area('map_text', 'Text Standort')),
  ], { max: 1 }],
  ['projects_list', 'Projekte · Karte & Liste (mit H1)', [...pageHead(), w(30, select('top', 'Kopf', { dark: 'Dunkel', light: 'Hell' })), w(30, select('style', 'Liste', { rows: 'Reihen (Video)', grid: 'Raster' }))], { max: 1 }],
  ['posts_list', 'Ratgeber · Artikelliste (mit H1)', [...pageHead(), help('„Bühne“: jede Zahl ein Artikel (Kennzahl im Artikel). In der Einleitung steht {n} für die Anzahl der Artikel.', { type: 'message', name: '', label: 'Darstellung', message: 'Bühne der Zahlen', new_lines: '', esc_html: 0 })], { max: 1 }],
  ['text', 'Text (Editor)', [
    w(30, text('eyebrow', 'Dachzeile')), w(70, text('title', 'Überschrift (H2)')), rich('content', 'Inhalt', { toolbar: 'full', media_upload: 1 }),
    w(50, bool('toc', 'Inhaltsverzeichnis aus den Zwischenüberschriften')), w(50, select('width', 'Breite', { reading: 'Lesebreite', wide: 'Breit' })),
  ]],
  ['article', 'Textseite mit H1 (Impressum, Datenschutz)', [
    w(30, text('eyebrow', 'Dachzeile', { default_value: 'Rechtliches' })), w(70, text('title', 'Überschrift (H1)')), crumb(),
    w(40, select('style', 'Darstellung', { side: 'Lesetext mit Inhaltsverzeichnis (Datenschutz)', imprint: 'Angaben in Blöcken (Impressum)' })), w(60, bool('toc', 'Inhaltsverzeichnis aus den Zwischenüberschriften', { default_value: 1 })),
    rich('content', 'Inhalt', { toolbar: 'full', media_upload: 0 }),
  ], { max: 1 }],
  ['thanks', 'Danke (nach dem Formular)', [
    text('title', 'Überschrift (H1)'), area('lead', 'Einleitung'), text('steps_title', 'Überschrift der Schritte', { default_value: 'So geht es weiter' }),
    list('steps', 'Schritte', [w(30, text('title', 'Titel')), w(45, area('text', 'Text')), w(25, text('tag', 'Hinweis', { placeholder: 'Angebot innerhalb von 1–2 Werktagen' }))], { layout: 'table' }),
    text('call_title', 'Überschrift „Persönliche Beratung“', { default_value: 'Persönliche Beratung? Wir sind für Sie da!' }),
    list('links', 'Links „In der Zwischenzeit“', [link('link', 'Link')], { layout: 'table', button_label: 'Link hinzufügen' }),
  ], { max: 1 }],
  ['contact_closing', 'Anfrage · Text, Adresse + Kontakt-Kasten', [
    w(70, text('title', 'Überschrift (H2)')), w(30, bool('address', 'Standort mit „Route planen“', { default_value: 1 })), area('text', 'Text'),
    w(50, text('panel_title', 'Titel im Kontakt-Kasten', { default_value: 'Wir freuen uns auf Ihre Nachricht' })), w(50, text('panel_text', 'Text im Kontakt-Kasten')),
  ]],
  ['closing', 'Abschluss · Anfrage', [w(70, text('title', 'Überschrift (H2)')), w(30, link('button', 'Button')), area('text', 'Text')]],
];

// Picker labels: „Group · Name", sorted, so the 27 layouts read as a short menu (user 2026-10-26: admin too crowded).
// Which layouts a post type may use: theme/nobil-v2/inc/admin.php (nobil_layouts_only_for).
const PICKER = {
  hero_home: 'Hero · Startseite (Film + Kacheln)', hero_page: 'Hero · Seite (Foto oder hell)', hero_intro: 'Hero · schlicht (Titel + Text)',
  energy_flow: 'Leistung · Energiefluss (Animation)', reasons: 'Leistung · Gründe', products: 'Leistung · Produkte (Modellreihe)', products_brands: 'Leistung · Produkte (Marken)', features: 'Leistung · Details mit Fotos', compare: 'Leistung · Vergleich (Balken)', spotlight: 'Leistung · Ein Produktfoto + Kriterien', ems_levers: 'Leistung · Energiemanagement: Drei Hebel', ems_product: 'Leistung · Energiemanagement: Produkt', ems_14a: 'Leistung · Energiemanagement: § 14a', models: 'Leistung · Modelle (Tabelle)', local: 'Leistung · Vor Ort (Stadtseite)',
  services_explorer: 'Inhalt · Leistungen als Haus (Startseite)', steps: 'Inhalt · So arbeiten wir (Ablauf)', benefits: 'Inhalt · Vorteile', figures: 'Inhalt · Zahlen',
  statement: 'Inhalt · Statement + Lösungen', text: 'Inhalt · Text', detail: 'Inhalt · Ausführlich (aufklappbar)',
  customers: 'Vertrauen · Kundenstimmen', region: 'Vertrauen · Region (Karte)', team: 'Vertrauen · Team', quality: 'Vertrauen · Qualität & Partner',
  quiz_inline: 'Anfrage · Systemberechnung (Schritte 1–3)', faq: 'Anfrage · FAQ & Kontakt', closing: 'Anfrage · Abschluss', contact_closing: 'Anfrage · Text + Kontakt-Kasten',
  contact: 'Seite · Kontakt', projects_list: 'Seite · Projekte (Liste)', posts_list: 'Seite · Ratgeber (Liste)', quiz_full: 'Seite · Systemberechnung',
  article: 'Seite · Textseite (Impressum, Datenschutz)', thanks: 'Seite · Danke',
};
const GROUP_ORDER = ['Hero', 'Leistung', 'Inhalt', 'Vertrauen', 'Anfrage', 'Seite'];
const pickerOrder = (a, b) => GROUP_ORDER.indexOf(PICKER[a[0]].split(' · ')[0]) - GROUP_ORDER.indexOf(PICKER[b[0]].split(' · ')[0]);

const sectionsGroup = {
  key: 'group_nb_sections', title: 'Seiteninhalt (Abschnitte)',
  description: 'Nobil v2: alle Abschnitte einer Seite – hinzufügen, verschieben, entfernen.',
  location: [[{ param: 'post_type', operator: '==', value: 'page' }], [{ param: 'post_type', operator: '==', value: 'product' }]],
  position: 'acf_after_title', menu_order: 0,
  fields: [base('flexible_content', 'nb_sections', 'Abschnitte', {
    instructions: 'Reihenfolge per Ziehen. Ein Hero gehört an den Anfang (er enthält die H1). Ohne Abschnitte zeigt die Seite den normalen Editor-Inhalt.',
    button_label: 'Abschnitt hinzufügen',
    // every layout: „Abschnitt ausblenden" — content stays saved, the section is left out (e.g. Team until photos exist)
    layouts: [...LAYOUTS].sort(pickerOrder).map(([name, , sub, { max = 0 } = {}]) => ({ name, label: PICKER[name], display: 'block', sub_fields: [HIDE, ...sub], min: '', max: max ? String(max) : '' })),
  })],
};

// ---------- records: fixed fields ----------
const projectGroup = {
  key: 'group_nb_project', title: 'Projekt (Nobil v2)', description: 'Kundenprojekt: Stimme, Video, Daten, Karte.',
  location: [[{ param: 'post_type', operator: '==', value: 'project' }]], position: 'acf_after_title', menu_order: 0,
  fields: [
    tab('Kunde'),
    w(50, text('nb_customer', 'Kunde (Name wie freigegeben)')), w(50, text('nb_place', 'Ort')),
    area('nb_quote', 'Zitat'), area('nb_summary', 'Kurzbeschreibung (2–4 Sätze)'),
    tab('Video & Bilder'),
    w(40, help('Nur die ID, z. B. dQw4w9WgXcQ', text('nb_youtube', 'YouTube-ID'))), w(20, select('nb_video_format', 'Videoformat', { vertical: 'Hochformat 9:16', wide: 'Querformat 16:9' })), w(20, image('nb_poster', 'Vorschaubild (4:5)')),
    w(20, help('Nur bei Querformat-Video: für die Projektseite', image('nb_poster_wide', 'Vorschaubild (16:9)'))),
    gallery('nb_gallery', 'Fotos'),
    tab('Anlage'),
    list('nb_specs', 'Daten', [w(40, text('label', 'Bezeichnung', { placeholder: 'Leistung' })), w(60, text('value', 'Wert', { placeholder: '9,8 kWp' }))], { layout: 'table' }),
    w(30, text('nb_month', 'Montage (Monat/Jahr)')), w(70, help('Leistungsseiten, zu denen das Projekt passt', posts('nb_services', 'Leistungen', ['product']))),
    tab('Karte'),
    w(25, num('nb_lat', 'Breitengrad', { step: 'any' })), w(25, num('nb_lon', 'Längengrad', { step: 'any' })), w(25, num('nb_dx', 'Versatz x (Kartenpunkte)')), w(25, num('nb_dy', 'Versatz y')),
    bool('nb_on_map', 'Auf der Karte zeigen', { default_value: 1 }),
  ],
};

const postGroup = {
  key: 'group_nb_post', title: 'Ratgeber-Artikel (Nobil v2)', description: 'Vorspann und passende Leistung; Inhaltsverzeichnis + Lesezeit werden berechnet.',
  location: [[{ param: 'post_type', operator: '==', value: 'post' }]], position: 'acf_after_title', menu_order: 0,
  fields: [
    area('nb_lead', 'Vorspann (unter der Überschrift)'), w(50, help('Thema in der Liste + Link „Mehr zu …“', post('nb_service', 'Passende Leistung', ['product']))),
    help('Die eine Zahl des Artikels – aus dem eigenen Text, nie erfunden. Ohne Kennzahl erscheint der Artikel nicht in der Ratgeber-Liste.',
      group('nb_key', 'Kennzahl', [w(15, text('pre', 'Vorsatz', { placeholder: 'bis zu' })), w(15, text('num', 'Zahl', { placeholder: '70' })), w(15, text('unit', 'Einheit', { placeholder: '%' })), w(40, text('label', 'Beschriftung')), w(15, bool('count', 'Hochzählen'))])),
  ],
};

// ---------- options page „Nobil – Einstellungen" (keys field_nobil_<name> kept from task 4.2) ----------
const settingsGroup = {
  key: 'group_nobil_settings', title: 'Nobil – Einstellungen', keyPrefix: 'field_nobil_',
  description: 'Kontaktdaten und gemeinsame Inhalte (Header, Menü, Footer, Abschnitte).',
  location: [[{ param: 'options_page', operator: '==', value: 'nobil-settings' }]], style: 'seamless', menu_order: 0,
  fields: [
    tab('Firma & Adresse'),
    w(50, text('company', 'Firmenname (Impressum, Footer)')), w(25, text('street', 'Straße')), w(25, text('city', 'PLZ & Ort')),
    url('maps_url', 'Google-Maps-Link'),
    tab('Kontakt'),
    w(33, help('Schreibweise wie angezeigt, z. B. 0821 0000000 – der Link wird daraus erzeugt.', text('phone', 'Telefon'))),
    w(33, help('z. B. 0160 0000000', text('whatsapp', 'WhatsApp-Nummer'))), w(34, email('email', 'E-Mail')),
    w(50, help('z. B. Mo–Sa 07:30–18:00 Uhr', text('hours', 'Öffnungszeiten (kurz)'))), w(50, help('Kontaktseite', text('hours_long', 'Öffnungszeiten (ausführlich)'))),
    w(33, help('z. B. 4,9 (von 5) — nur Ersatz: gezeigt wird der Wert aus „Google-Bewertungen“, solange das Plugin Daten hat', text('rating', 'Google-Bewertung'))), w(33, help('nach „Angebot innerhalb von …“, z. B. 1–2 Werktagen', text('offer_time', 'Zeit bis zum Angebot'))),
    tab('Social Media'),
    url('facebook', 'Facebook'), url('instagram', 'Instagram'), url('youtube', 'YouTube'),
    // Google Ads (docs/ADS.md, 2026-12-04): empty = no Ads tag, no „Marketing" in the consent banner. GA4 is fixed in module analytics.
    tab('Tracking'),
    help('z. B. AW-123456789 (Google Ads → Ziele → Conversions → Google-Tag). Leer = kein Google Ads und keine Kategorie „Marketing“ im Cookie-Banner. Erst eintragen, wenn die Datenschutzerklärung den Abschnitt Google Ads enthält.', text('ads_id', 'Google Ads – Conversion-ID')),
    w(20, help('Conversion-Label (Teil nach dem „/“)', text('ads_label_quiz', 'Label Systemberechnung'))), w(20, text('ads_label_kontakt', 'Label Kontaktformular')),
    w(20, text('ads_label_tel', 'Label Klick auf Telefon')), w(20, text('ads_label_whatsapp', 'Label Klick auf WhatsApp')), w(20, text('ads_label_mail', 'Label Klick auf E-Mail')),
    tab('Leistungen'),
    help('Eine Quelle für Menü „Leistungen“, mobiles Menü, Footer, Haus-Explorer (Startseite) und die Liste in „Über uns“. Leer = Standard aus dem Theme.', list('services', 'Leistungen', [
      w(25, text('title', 'Name')), w(25, post('page', 'Seite', ['product', 'page'])), w(25, select('part', 'Bauteil im Haus', { pv: 'Solarmodule', wp: 'Wärmepumpe', kl: 'Klimaanlage', wb: 'Wallbox', sp: 'Stromspeicher', ems: 'Energiemanagement', ns: 'Notstrom (nicht im Haus)' })), w(25, image('image', 'Produktbild (Menü)')),
      w(15, text('pre', 'Vorsatz', { placeholder: 'bis zu' })), w(15, text('num', 'Zahl (%)', { placeholder: '70' })), w(30, text('label', 'Kennzahl', { placeholder: 'Eigenstrom' })), w(40, text('desc', 'Kurzbeschreibung (Haus-Explorer)')),
      w(70, image('photo', 'Foto (Haus-Explorer)')), w(30, text('photo_pos', 'Bildausschnitt', { placeholder: '72%' })),
    ], { max: 8, collapsed: 'field_title' })),
    tab('Gemeinsame Inhalte'),
    group('benefits', 'Vorteile „Darauf können Sie sich verlassen“', [
      text('title', 'Überschrift'),
      list('groups', 'Gruppen', [w(40, text('title', 'Titel')), w(60, help('Ein Punkt pro Zeile', area('items', 'Punkte', { rows: 5 })))], { layout: 'table', max: 4 }),
    ]),
    area('step_note', 'Hinweis unter „So arbeiten wir“'), area('models_note', 'Hinweis unter den Produkten'),
    tab('Logos'),
    list('badges', 'Mitgliedschaften & Siegel', [w(40, image('image', 'Logo')), w(60, text('name', 'Name (Alt-Text)'))], { layout: 'table' }),
    list('partners', 'Partner / Hersteller', [w(30, image('image', 'Logo')), w(40, text('name', 'Name')), w(30, help('nur bei kleinen Wortmarken, z. B. 1,5', text('scale', 'Vergrößerung')))], { layout: 'table' }),
  ],
};

// ---------- build: keys, ACF defaults, write ----------
const DEFAULTS = { aria_label: '', instructions: '', required: 0, conditional_logic: 0, wrapper: { width: '', class: '', id: '' } };
let anon = 0;
const build = (field, prefix, siblings) => {
  const id = field.name || `${field.type}_${(anon += 1)}`;
  const key = `${prefix}${id}`;
  const f = { key, label: field.label, name: field.name, 'aria-label': '', ...DEFAULTS, ...field };
  delete f.aria_label;
  if (f.sub_fields) f.sub_fields = f.sub_fields.map((s) => build(s, `${key}__`, f.sub_fields));
  if (f.layouts) f.layouts = Object.fromEntries(f.layouts.map((l) => [`layout_nb_${l.name}`, { key: `layout_nb_${l.name}`, ...l, sub_fields: l.sub_fields.map((s) => build(s, `field_nb_${l.name}__`, l.sub_fields)) }]));
  if (f.collapsed) f.collapsed = `${key}__${f.collapsed.replace('field_', '')}`;
  if (Array.isArray(f.conditional_logic)) { // sibling name → sibling key
    f.conditional_logic = f.conditional_logic.map((and) => and.map((r) => ({ ...r, field: `${prefix}${siblings.find((s) => s.name === r.field).name}` })));
  }
  return f;
};
const write = (g) => {
  const { keyPrefix = 'field_', ...rest } = g;
  anon = 0;
  const json = {
    position: 'normal', style: 'default', label_placement: 'top', instruction_placement: 'label', hide_on_screen: '', active: true, show_in_rest: 0,
    ...rest, fields: rest.fields.map((f) => build(f, keyPrefix, rest.fields)), modified: Math.floor(Date.now() / 1000),
  };
  fs.writeFileSync(path.join(out, `${g.key}.json`), `${JSON.stringify(json, null, 4)}\n`);
  const count = (fs_) => fs_.reduce((n, f) => n + 1 + count(f.sub_fields || []) + Object.values(f.layouts || {}).reduce((m, l) => m + count(l.sub_fields), 0), 0);
  console.log(`  ${g.key}.json  ${count(json.fields)} fields`);
};

fs.mkdirSync(out, { recursive: true });
for (const g of [sectionsGroup, projectGroup, postGroup, settingsGroup]) write(g);
