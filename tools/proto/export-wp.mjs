// Prototype content → WordPress (task 4.4b test content; the base of the 4.6 migration, docs/MIGRATION.md).
// Writes tools/wp/content.json (git-ignored): the section rows of every service page in the shape of the ACF field
// `nb_sections` (tools/acf-fields.mjs), the customer projects and the shared options. Images are referenced by their
// asset path (src/assets/images/<name>.webp); tools/wp/import-content.php uploads them once into the media library.
// Run: node tools/proto/export-wp.mjs  →  wp eval-file tools/wp/import-content.php tools/wp/content.json
import fs from 'node:fs';
import path from 'node:path';
import { answer, FAQ, S, steps, T } from './home-data.mjs';
import { HOME, TIMES } from './home.mjs';
import { ABOUT, aboutSections } from './about.mjs';
import { dankeMain, KONTAKT_VARIANTS } from './contact.mjs';
import { KEY, POSTS } from './blog.mjs';
import { LIST_TOP, listClosing, PROJECTS } from './projects.mjs';
import { PAGES } from './legal.mjs';
import { QUIZ_VARIANTS } from './quiz.mjs';
import { brandSpecs, detailBody } from './service.mjs';
import { COMPANY_BENEFITS, MODELS_NOTE, STEP_NOTE } from './services/shared.mjs';
import pv from './services/photovoltaik.mjs';
import pvMuenchen from './services/photovoltaik-muenchen.mjs';
import speicher from './services/stromspeicher.mjs';
import { waermepumpe, waermepumpeMuenchen } from './services/waermepumpe.mjs';
import wallbox from './services/wallbox.mjs';
import klima from './services/klimaanlage.mjs';
import ems from './services/energiemanagement.mjs';
import notstrom from './services/notstrom.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const out = path.join(root, 'tools/wp/content.json');

// project keys = prototype testimonial ids; slugs/geo as tools/proto/projects.mjs + home-data PINS
const GEO = {
  zw: { lon: 10.8333, lat: 48.2717, dx: -80, dy: 55 },
  ag: { lon: 10.8978, lat: 48.3705, dx: -45, dy: -95 },
  is: { lon: 11.3667, lat: 48.2567, dx: 0, dy: -85 },
  th: { lon: 11.5755, lat: 48.1374, dx: 60, dy: 40 },
  mu: { lon: 10.5111, lat: 49.3467, dx: 0, dy: 0 },
};
const img = (m) => (m && (m.img || m.name) ? { src: `images/${m.img || m.name}.webp`, alt: m.alt || '' } : null);
const file = (src, alt = '') => ({ src, alt });
// copy that lives only inside prototype markup (no data object): read it from the generated section, so it stays one source
const pick = (html, re, all = false) => {
  const clean = (t) => t.replace(/\s+/g, ' ').trim();
  if (all) return [...html.matchAll(re)].map((m) => clean(m[1]));
  const m = html.match(re);
  if (!m) throw new Error(`export-wp: ${re} not found`);
  return clean(m[1]);
};
const lines = (list) => (list || []).join('\n');
const linkOf = (l) => (l ? { title: l[0], url: l[1], target: '' } : null);

const sectionsOf = (s) => {
  const rows = [];
  rows.push({
    acf_fc_layout: 'hero_page', style: 'photo', eyebrow: s.hero.eyebrow, title: s.hero.h1, lead: s.hero.lead, crumb: s.name,
    image: img(s.hero.media), focus: s.hero.media.pos || '', image_alt: '', media_id: s.hero.media.img ? '' : s.hero.media.id,
    button: null, phone: 1,
    facts: s.hero.facts.map((f) => ({ pre: f.pre || '', num: f.num, unit: f.unit || '', label: f.label, star: f.star ? 1 : 0 })),
  });
  if (s.compare) { const c = s.compare; rows.push({ acf_fc_layout: 'compare', eyebrow: c.eyebrow, title: c.title, intro: c.intro, unit: c.unit, footnote: c.footnote, rows: c.rows.map((r) => ({ name: r.name, note: r.note, kw: r.kw, kw_label: r.kwLabel, time: r.time, best: r.best ? 1 : 0 })) }); }
  rows.push({
    acf_fc_layout: 'energy_flow', theme: s.flow.theme || 'pv', eyebrow: s.flow.eyebrow, title: s.flow.title, intro: s.flow.intro || '',
    image: img(s.flow.image),
    stops: s.flow.stops.map((st) => ({
      time: st.time, title: st.title, text: st.text, list: lines(st.list), link: linkOf(st.link),
      id: st.id, sun: st.sun, level: st.level ?? '', state: st.state || '', grid_off: st.gridOff ? 1 : 0, flows: (st.flows || []).join(' '),
    })),
  });
  if (s.spotlight) { const p = s.spotlight; rows.push({ acf_fc_layout: 'spotlight', eyebrow: p.eyebrow, title: p.title, intro: p.intro, image: img(p.img), caption: p.caption, product_name: p.product?.name || '', product_facts: lines(p.product?.facts), items: p.items, brands: p.brands, cta: p.cta }); }
  if (s.reasons) rows.push({ acf_fc_layout: 'reasons', eyebrow: s.reasons.eyebrow || '', title: s.reasons.title, intro: s.reasons.intro || '', items: s.reasons.items });
  if (s.features) rows.push({ acf_fc_layout: 'features', title: s.features.title, items: s.features.items.map((f) => ({ image: img(f.img), title: f.title, text: f.text })) });
  if (s.local) rows.push({ acf_fc_layout: 'local', city: s.local.city, eyebrow: s.local.eyebrow, title: s.local.title, text: s.local.text, project: { key: s.local.customer }, lat: s.local.lat, lon: s.local.lon });
  const st = s.steps;
  rows.push({
    acf_fc_layout: 'steps', eyebrow: st.eyebrow || 'So arbeiten wir', title: st.title,
    first: { title: st.first.title, text: st.first.text, tag: st.first.tag || '', action: st.first.action || '' },
    next: st.next.map((n) => ({ tag: n.tag || '', title: n.title, text: n.text })),
    note: st.note === STEP_NOTE ? '' : st.note || TIMES, // no note → ablaufSection() default
  });
  const p = s.products;
  const prod = []; // the products slot: under the hero on pages with a showcase (3c.4) or the SMARTFOX sections (EMS), else here
  if (s.ems) { // ✓ user 2026-11-19 A „Drei Hebel“ (tools/proto/ems.mjs): levers → SMARTFOX → § 14a, then the Fronius line-up
    const { levers, product, p14a } = s.ems;
    prod.push({ acf_fc_layout: 'ems_levers', eyebrow: levers.eyebrow, title: levers.title, intro: levers.intro, items: levers.items.map((it) => ({ title: it.title, text: it.text, uses: lines(it.uses) })) });
    prod.push({ acf_fc_layout: 'ems_product', eyebrow: product.eyebrow, title: product.title, intro: product.intro, image: img(product.img), image_pos: product.img.pos || '', logo: 'smartfox', brand: product.brand, source: product.source, facts: lines(product.facts), cta: product.cta });
    prod.push({ acf_fc_layout: 'ems_14a', eyebrow: p14a.eyebrow, title: p14a.title, intro: p14a.intro, bar: { full: p14a.bar.full, min: p14a.bar.min, full_label: p14a.bar.fullLabel, min_label: p14a.bar.minLabel, note: p14a.bar.note }, modules: p14a.modules, more: p14a.more, local: p14a.local, source: p14a.source });
  }
  const sc = p?.showcase;
  const brandList = p?.brands || sc?.brands;
  if (brandList) { // ✓ variant E „Marken" (user 2026-11-12) — model data as generic rows (brandSpecs, same as the prototype)
    const x = p.brandsExtra;
    const L = sc ? sc.leads[sc.lead] : null;
    const li = L ? brandList.findIndex((b) => b.id === L.brand) : 0;
    prod.push({
      acf_fc_layout: 'products_brands', display: sc ? 'showcase' : 'cards', title: p.title, intro: (p.brandsIntro || sc?.intro || [p.lineupIntro || []].flat()).join('\n'),
      photo: img(p.lineupPhoto), photo_pos: p.lineupPhoto?.pos || '',
      ...(sc ? {
        sc_eyebrow: sc.eyebrow, look: sc.look || 'light', models_tabs: sc.models ? 1 : 0, over_left: L.over === 'left' ? 1 : 0,
        lead_brand: li + 1, lead_model: L.model != null ? L.model + 1 : '', ask: L.ask,
        tiles: L.tiles.map((t) => ({ type: t.type, size: t.size || '', cut: t.cut ? 1 : 0, dark: t.dark ? 1 : 0, pos: t.pos || '', image: img(t.img), caption: t.caption || '', pre: t.pre || '', num: t.num || '', unit: t.unit || '', label: t.label || '', title: t.title || '', text: t.text || '' })),
        hotspots: L.hotspots || [],
      } : {}),
      brands: brandList.map((b) => ({
        logo: b.logo, name: b.name, tech: b.tech, profile: b.profile, facts: lines(b.facts),
        lead: b.lead != null ? b.lead + 1 : '', ambient: img(b.ambient), ambient_pos: b.ambient?.pos || '',
        duel: b.duel ? { show: b.duel.show ? 1 : 0, title: b.duel.title, rows: b.duel.rows, both: lines(b.duel.both), summary: b.duel.summary } : { show: 0 },
        models: b.models.map((m) => ({
          name: m.name, tab: m.tab || '', short: m.short, sheet: m.sheet || '', image: img(m.img), back: img(m.back), fill: m.img?.fill ? 1 : 0,
          pre: m.figure.pre || '', num: m.figure.num, unit: m.figure.unit || '', label: m.figure.label,
          specs: p.brands ? brandSpecs(p, b, m).map((r) => ({ label: r.label, card_label: r.cardLabel === r.label ? '' : r.cardLabel, value: r.value, card: r.card ? 1 : 0, table: r.table ? 1 : 0 })) : [],
        })),
      })),
      extra: x ? { logo: x.logo, name: x.name, eyebrow: x.eyebrow, title: x.title, image: img(x.img), text: x.text, facts: lines(x.facts) } : { logo: '' },
      guide_title: p.brandsGuide?.title || '', guide: p.brandsGuide?.items || [],
      table_common: p.brandsTableCommon || '', table_note: p.brandsTableNote || '',
      note: p.note === MODELS_NOTE ? '' : p.note || '', cta: p.cta || 'Kostenlose Beratung',
    });
  }
  if (p && !brandList) {
    const list = p.lineup || p.items;
    const spec = (it) => ({ pre: it.pre || '', num: it.num || '', unit: it.unit || '', label: it.label || '', name: it.name, text: it.text || '', facts: lines(it.facts) });
    prod.push({
      acf_fc_layout: 'products', title: p.title, intro: [p.lineupIntro || p.intro].flat().join('\n'),
      photo: img(p.lineupPhoto), photo_pos: p.lineupPhoto?.pos || '',
      models: list.map((it) => ({ brand: it.brand || '', image: img(it.img), fill: it.img?.fill ? 1 : 0, ...spec(it) })),
      rest_title: p.lineup && p.items?.length && !p.lineupOnly ? p.restTitle || '' : '',
      rest: p.lineup && p.items?.length && !p.lineupOnly ? p.items.map(spec) : [],
      more: p.more || '', note: p.note === MODELS_NOTE ? '' : p.note || '', cta: p.cta || 'Kostenlose Beratung',
    });
  }
  if (sc || s.ems) rows.splice(1, 0, ...prod); else rows.push(...prod);
  if (s.models) { // Notstrom: row 1 of the data = the columns' sub line (Einphasig / Dreiphasig)
    const [[, ...meta], ...rest] = s.models.rows;
    rows.push({
      acf_fc_layout: 'models', title: s.models.title, intro: s.models.intro || '', note: s.models.note || '', sheet: s.models.sheet || '',
      cols: s.models.cols.map((name, i) => ({ name, meta: meta[i] || '' })), rows: rest.map(([label, ...v]) => ({ label, values: v.join(' | ') })),
    });
  }
  rows.push({ acf_fc_layout: 'benefits', source: 'company', title: '', groups: [] }); // ✓ variant B „Unternehmen" (3b.2)
  rows.push({ acf_fc_layout: 'customers', title: 'Das sagen unsere Kunden', projects: [] });
  rows.push({ acf_fc_layout: 'quiz_inline', title: 'Wir starten Ihre persönliche Systemberechnung', service: s.quiz, intro: s.quizIntro || '' });
  if (s.detail) rows.push({ acf_fc_layout: 'detail', title: s.detail.title, intro: s.detail.intro, items: s.detail.items.map((d) => ({ title: d.title, content: detailBody(d.body) })) });
  rows.push({
    acf_fc_layout: 'faq', title: 'Häufig gestellte Fragen', contact: 1, panel_title: '', panel_text: '',
    items: s.faq.map((f) => ({ question: f.q, answer: answer(f.a) })),
  });
  return rows;
};

// ---------- Home (tools/proto/home.mjs HOME) ----------
const H = HOME;
const homeSections = [
  {
    acf_fc_layout: 'hero_home', eyebrow: pick(H.hero, /<p class="eyebrow">(.*?)<\/p>/), title: pick(H.hero, /<h1[^>]*>(.*?)<\/h1>/), lead: pick(H.hero, /<p class="hero__lead">(.*?)<\/p>/),
    button: { title: pick(H.hero, /<a class="btn" href="#quiz">(.*?)<\/a>/), url: '#quiz', target: '' },
    video: file('video/home-hero.mp4'), video_mobile: file('video/home-hero-720.mp4'), poster: file('video/home-hero-poster.webp'),
    tile_brands: { title: pick(H.hero, /hero-tile--komp">\s*<p class="hero-tile__title">(.*?)<\/p>/), text: pick(H.hero, /hero-tile--komp">\s*<p[^>]*>.*?<\/p>\s*<p>(.*?)<\/p>/), image: file('images/products/fronius-reserva.webp', 'Fronius Reserva Batteriespeicher') },
    tile_savings: { pre: 'bis zu', num: '80', unit: '%', title: pick(H.hero, /hero-tile--kost">[\s\S]*?<p class="hero-tile__title">(.*?)<\/p>/), text: pick(H.hero, /hero-tile--kost">[\s\S]*?<p class="hero-tile__title">.*?<\/p>\s*<p>(.*?)<\/p>/) },
    tile_app: { title: pick(H.hero, /hero-tile--app">\s*<p class="hero-tile__title">(.*?)<\/p>/), text: pick(H.hero, /hero-tile--app">\s*<p[^>]*>.*?<\/p>\s*<p>(.*?)<\/p>/) },
    tile_hand: { title: pick(H.hero, /hero-tile--hand">\s*<p class="hero-tile__big">(.*?)<\/p>/), text: pick(H.hero, /hero-tile--hand">\s*<p[^>]*>.*?<\/p>\s*<p>(.*?)<\/p>/), link: { title: 'Systemberechnung starten', url: '#quiz', target: '' } },
  },
  { acf_fc_layout: 'services_explorer', eyebrow: pick(H.leistungen, /<p class="eyebrow">(.*?)<\/p>/), title: pick(H.leistungen, /<h2[^>]*>(.*?)<\/h2>/), intro: '' },
  {
    acf_fc_layout: 'steps', eyebrow: 'So arbeiten wir', title: pick(H.ablauf, /<h2[^>]*>(.*?)<\/h2>/),
    first: { title: 'Was interessiert Sie?', text: steps[0].text, tag: steps[0].tag, action: '' },
    next: steps.slice(1).map((n) => ({ tag: n.tag, title: n.title, text: n.text })), note: TIMES,
  },
  { acf_fc_layout: 'customers', title: 'Das sagen unsere Kunden', projects: [] },
  {
    acf_fc_layout: 'region', title: pick(H.region, /<h2[^>]*>(.*?)<\/h2>/), text: pick(H.region, /<h2[^>]*>.*?<\/h2>\s*<p>(.*?)<\/p>/),
    links: [...H.region.matchAll(/<a class="link-row" href="([^"]+)"><span class="link-row__title">(.*?)<\/span>/g)].map((m) => ({ link: { title: m[2], url: m[1], target: '' } })),
    projects: ['zw', 'is', 'th', 'mu'].map((key) => ({ key })), // home-data PINS (Augsburg „Kunde" sits on the sun)
  },
  {
    acf_fc_layout: 'figures', style: 'visual',
    items: [
      { pre: '', num: '10–25', unit: ' Jahre', label: 'Garantie – je nach Produkt und Hersteller', viz: 'span', from: '0.4', to: '' },
      { pre: 'bis zu', num: '80', unit: ' %', label: 'bis zu 80 % weniger Stromkosten', viz: 'bar', from: '', to: '0.8' },
      { pre: '', num: '15', unit: '+', label: 'Kompetente Fachberater', viz: 'dots', from: '', to: '' },
    ],
  },
  { acf_fc_layout: 'quiz_inline', title: 'Wir starten Ihre persönliche Systemberechnung', service: '', intro: '' },
  { acf_fc_layout: 'faq', title: 'Häufig gestellte Fragen', contact: 1, panel_title: '', panel_text: '', items: FAQ.map((f) => ({ question: f.q, answer: answer(f.a) })) },
];

// ---------- Über uns (tools/proto/about.mjs) ----------
const A = aboutSections();
const aboutPage = [
  {
    acf_fc_layout: 'hero_page', style: 'light', eyebrow: 'Über uns', title: pick(A.hero, /<h1[^>]*>(.*?)<\/h1>/), lead: pick(A.hero, /<p class="svc-hero__lead">(.*?)<\/p>/), crumb: 'Über uns',
    map: 1, image: null, focus: '', image_alt: '', media_id: '', button: { title: 'Kontakt aufnehmen', url: '#kontakt', target: '' }, phone: 1,
    facts: ABOUT.facts.map((f) => ({ pre: f.pre || '', num: f.num, unit: f.unit || '', label: f.label, star: f.star ? 1 : 0 })),
  },
  {
    acf_fc_layout: 'statement', title: pick(A.ziel, /<h2[^>]*>(.*?)<\/h2>/), statement: pick(A.ziel, /<p class="about-ziel__statement">(.*?)<\/p>/),
    text: pick(A.ziel.split('about-ziel__statement')[1], /\n\s*<p>(.*?)<\/p>/g, true).map((p) => `<p>${p}</p>`).join('\n'), links_title: 'Nobil Solar Lösungen', links: 1,
  },
  {
    acf_fc_layout: 'steps', eyebrow: 'So arbeiten wir', title: pick(A.ablauf, /<h2[^>]*>(.*?)<\/h2>/),
    first: { title: 'Was interessiert Sie?', text: steps[0].text, tag: steps[0].tag, action: 'Systemberechnung starten' },
    next: steps.slice(1).map((n) => ({ tag: n.tag, title: n.title, text: n.text })), note: TIMES,
  },
  { // hidden until photos + roles exist (user 2026-11-12) — switched on in the admin („Abschnitt ausblenden“ off)
    acf_fc_layout: 'team', hide: 1, title: 'Unser Team', intro: '', style: 'row',
    members: ABOUT.team.map((p) => ({ photo: p.img ? file(`images/${p.img}.webp`, `Porträt ${p.name}`) : null, media_id: p.media || '', name: p.name, role: p.role, text: p.text, quote: p.quote ? 1 : 0 })),
  },
  { acf_fc_layout: 'quality', title: pick(A.qualitaet, /<h2[^>]*>(.*?)<\/h2>/), text: `<p>${pick(A.qualitaet, /<\/h2>\s*<p>(.*?)<\/p>/)}</p>`, badges: 1, partners: 1 },
  { acf_fc_layout: 'customers', title: 'Das sagen unsere Kunden', projects: [] },
  {
    acf_fc_layout: 'contact_closing', title: pick(A.kontakt, /<h2[^>]*>(.*?)<\/h2>/), text: pick(A.kontakt, /<\/h2>\s*<p>(.*?)<\/p>/), address: 1,
    panel_title: pick(A.kontakt, /<h3 id="kontakt-title"[^>]*>(.*?)<\/h3>/), panel_text: '', // B „Kontakt links“ (2026-11-19): the card shows no panel text
  },
];

// ---------- Kontakt + Danke (tools/proto/contact.mjs, chosen C / dark) ----------
const K = KONTAKT_VARIANTS.c();
const kontaktPage = [{
  acf_fc_layout: 'contact', eyebrow: 'Kontakt', title: 'Kontakt', crumb: 'Kontakt', lead: pick(K, /<p class="contact-top__lead">(.*?)<\/p>/),
  panel_title: pick(K, /<h2 id="form-title">(.*?)<\/h2>/), panel_text: pick(K, /<h2 id="form-title">.*?<\/h2>\s*<p>(.*?)<\/p>/),
  map: 1, map_title: pick(K, /<h2 id="standorte-title">(.*?)<\/h2>/), map_text: pick(K, /<h2 id="standorte-title">.*?<\/h2>\s*<p>(.*?)<\/p>/),
}];
const D = dankeMain({ dark: true });
const dankePage = [{
  acf_fc_layout: 'thanks', title: pick(D, /<h1[^>]*>(.*?)<\/h1>/), lead: pick(D, /<p class="thanks__lead">(.*?)<\/p>/), steps_title: pick(D, /<h2 class="thanks__h2" id="next-title">(.*?)<\/h2>/),
  steps: steps.map((n) => ({ title: n.title, text: n.text, tag: n.tag })), call_title: pick(D, /<h2 class="thanks__h2" id="call-title">(.*?)<\/h2>/),
  links: [...D.matchAll(/<a class="link-row" href="([^"]+)"><span class="link-row__title">(.*?)<\/span>/g)].map((m) => ({ link: { title: m[2], url: m[1], target: '' } })),
}];

// services list (options) = home-data S (key figures as on Home) + the menu images (prototype/header.html), menu order
const MENU_IMG = { ns: ['products/sigen-energy-gateway', 'Notstrom'], pv: ['products/pv-module-full-black', 'Photovoltaik'], sp: ['products/fronius-reserva', 'Stromspeicher'], wp: ['products/bosch-compress-5800i', 'Wärmepumpe'], kl: ['products/bosch-climate-7000i-innen', 'Klimaanlage'], wb: ['products/fronius-wattpilot-flex', 'Wallbox'] };
const PHOTO = { pv: ['pv-haus', '72%'], wp: ['waermepumpe', '56%'], kl: ['klimaanlage', '70%'], wb: ['wallbox', '66%'], sp: ['speicher', '64%'], ems: ['energiemanagement', '60%'] };
const services = ['pv', 'sp', 'wp', 'kl', 'wb', 'ems'].map((id) => S.find((x) => x.id === id)).map((x) => ({
  title: x.name, page: { path: x.href }, part: x.id, pre: x.pre, num: x.num, label: x.label, desc: x.desc,
  image: MENU_IMG[x.id] ? file(`images/${MENU_IMG[x.id][0]}.webp`) : null, photo: file(`images/services/${PHOTO[x.id][0]}-1280.webp`), photo_pos: PHOTO[x.id][1],
}));
// 7th service (user 2026-11-13): menus only (part „ns" is not on the house)
services.push({ title: 'Notstrom', page: { path: notstrom.url }, part: 'ns', pre: '', num: '', label: '0 ms Unterbrechung', desc: 'Notstrom ohne Unterbrechung mit dem Sigen Energy Gateway.', image: file('images/products/sigen-energy-gateway.webp'), photo: file('images/services/notstrom-1280.webp'), photo_pos: '64%' });

// ---------- Projekte, Ratgeber, Systemberechnung, Impressum, Datenschutz ----------
const PT = LIST_TOP.dark(), PC = listClosing();
const projectsPage = [
  { acf_fc_layout: 'projects_list', eyebrow: 'Projekte', title: 'Projekte', crumb: 'Projekte', lead: pick(PT, /<p class="proj-top__lead">(.*?)<\/p>/), top: 'dark', style: 'rows' },
  {
    acf_fc_layout: 'contact_closing', title: pick(PC, /<h2[^>]*>(.*?)<\/h2>/), text: pick(PC, /<\/h2>\s*<p>(.*?)<\/p>/), address: 0,
    panel_title: pick(PC, /<h3 id="kontakt-title"[^>]*>(.*?)<\/h3>/), panel_text: '',
  },
];
const blogPage = [{ acf_fc_layout: 'posts_list', eyebrow: 'Ratgeber', title: 'Ratgeber', crumb: 'Ratgeber', lead: '{n} Artikel, {n} Zahlen – das Wichtigste rund um Solarenergie, Speicher und Wärmepumpe auf einen Blick.' }];
const Q = QUIZ_VARIANTS.focus();
const quizPage = [{ acf_fc_layout: 'quiz_full', crumb: 'Systemberechnung', eyebrow: pick(Q, /<p class="eyebrow">(.*?)<\/p>/), title: pick(Q, /<h1[^>]*>(.*?)<\/h1>/), intro: pick(Q, /<p class="quiz-page__lead">(.*?)<\/p>/) }];
const legalBody = (html, re) => html.match(re)[1].replace(/<!--[\s\S]*?-->/g, '').replace(/^\s+/gm, '').trim();
const impressumPage = [{ acf_fc_layout: 'article', eyebrow: 'Rechtliches', title: 'Impressum', crumb: 'Impressum', style: 'imprint', toc: 0, content: legalBody(PAGES.impressum.main, /<div class="legal__grid">([\s\S]*?)<\/div>\s*<p class="legal__more">/) }];
const datenschutzPage = [{ acf_fc_layout: 'article', eyebrow: 'Rechtliches', title: 'Datenschutzerklärung', crumb: 'Datenschutz', style: 'side', toc: 1, content: legalBody(PAGES.datenschutz.main, /<div class="prose article-body legal__body">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/) }];

// ---------- SEO (task 4.7): <title>, meta description, noindex of the generated prototype page → Yoast fields ----------
const seoOf = (file) => {
  const head = fs.readFileSync(path.join(root, 'prototype', file), 'utf8').split('</head>')[0];
  const get = (re) => (head.match(re)?.[1] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim();
  return { title: get(/<title>([^<]*)<\/title>/), description: get(/<meta name="description" content="([^"]*)"/), noindex: /<meta name="robots" content="noindex/.test(head) ? 1 : 0 };
};
const PAGE_FILES = { '/': 'index.html', '/uber-uns/': 'uber-uns.html', '/kontakt/': 'kontakt.html', '/vielen-dank/': 'vielen-dank.html', '/projects/': 'projects.html', '/blog/': 'blog.html', '/quiz/': 'quiz.html', '/impressum/': 'impressum.html', '/datenschutzerklarung/': 'datenschutzerklarung.html' };
for (const s of [pv, speicher, waermepumpe, klima, wallbox, ems, pvMuenchen, waermepumpeMuenchen, notstrom]) PAGE_FILES[s.url] = s.file;

const data = {
  posts: POSTS.map((p) => ({ path: p.url, seo: seoOf(`blog/${p.slug}.html`), title: p.h1, lead: p.lead, body: p.body, service: { path: p.categoryUrl }, key: { ...KEY[p.slug], count: KEY[p.slug].count ? 1 : 0 } })),
  pages: [
    { path: '/', sections: homeSections },
    ...[pv, speicher, waermepumpe, klima, wallbox, ems, pvMuenchen, waermepumpeMuenchen].map((s) => ({ path: s.url, sections: sectionsOf(s) })),
    { path: notstrom.url, create: { type: 'product', title: notstrom.name, slug: notstrom.slug }, sections: sectionsOf(notstrom) }, // new page (no live equivalent)
    { path: '/uber-uns/', sections: aboutPage },
    { path: '/kontakt/', sections: kontaktPage },
    { path: '/vielen-dank/', sections: dankePage },
    { path: '/projects/', sections: projectsPage },
    { path: '/blog/', sections: blogPage },
    { path: '/quiz/', sections: quizPage },
    { path: '/impressum/', sections: impressumPage },
    { path: '/datenschutzerklarung/', sections: datenschutzPage },
  ].map((pg) => ({ ...pg, seo: seoOf(PAGE_FILES[pg.path]) })),
  projects: T.map((t, i) => ({
    key: t.id, slug: PROJECTS[i].slug, seo: seoOf(`project/${PROJECTS[i].slug}.html`), customer: t.name, place: t.ort, quote: t.q, youtube: t.yt, format: t.wide ? 'wide' : 'vertical', order: i,
    poster: { src: `images/testimonials/${t.id}.webp`, alt: '' }, ...(t.wide ? { poster_wide: { src: `images/testimonials/${t.id}-wide.webp`, alt: '' } } : {}),
    ...(GEO[t.id] ? { ...GEO[t.id], on_map: 1 } : { on_map: 0 }),
    specs: [['Komponenten', '[[TODO: Q15]]'], ['Leistung', '[[TODO]] kWp'], ['Speicher', '[[TODO]] kWh'], ['Montage', '[[TODO: Monat/Jahr]]']].map(([label, value]) => ({ label, value })), // projects.mjs TODO_SPECS
  })),
  options: {
    offer_time: '1–2 Werktagen',
    hours_long: 'Montag–Samstag: 07:30–18:00 Uhr · Sonntag: geschlossen',
    services,
    step_note: STEP_NOTE,
    models_note: MODELS_NOTE,
    benefits: { title: COMPANY_BENEFITS.title, groups: COMPANY_BENEFITS.groups.map((g) => ({ title: g.title, items: lines(g.items) })) },
  },
};

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(data, null, 1));
console.log(`written tools/wp/content.json — ${data.pages.length} pages, ${data.projects.length} projects`);
