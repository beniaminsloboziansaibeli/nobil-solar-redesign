// Shared data + markup helpers for the Home sections (services, isometric parts, house, steps, testimonials, map, quiz, FAQ).
// Imported by gen-ab.mjs (exploration pages) and home.mjs (final Home + home-kombi). Copy is from docs/CONTENT.md.
import fs from 'node:fs';
import path from 'node:path';
import { mapSvg, mapSize, project } from './region-map.mjs';

const FAQ = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, 'data/faq-home.json'), 'utf8'));
const root = path.resolve(import.meta.dirname, '../..');
const house = fs.readFileSync(`${root}/prototype/directions.html`, 'utf8').match(/<svg class="house"[\s\S]*?<\/svg>/)[0];
const extras = `
  <polygon class="detail" points="189.6,206.4 172.3,196.4 172.3,183.6 189.6,193.6"/>
  <polygon class="panel" points="182.7,244 173.7,238.8 173.7,224.4 182.7,229.6"/>
  <polygon class="panel" points="283.9,209.6 291.5,205.2 291.5,189.2 283.9,193.6"/>`;
const houseX = house.replace('<path class="flow"', `${extras}\n  <path class="flow"`).replace(/<circle class="halo"[^>]*\/>\s*<circle class="sun"[^>]*\/>/, '');

// services (copy from CONTENT.md; Sie-form of the Wallbox card = NEU)
const S = [
  { id: 'pv', name: 'Photovoltaik', href: '/photovoltaik/', pre: 'bis zu', num: '70', label: 'Eigenstrom', desc: 'Mehr eigene Energie das ganze Jahr über.', hx: 57.5, hy: 39.4, part: 'pv', t: 't = 0.08', time: 'Morgens', nx: 113.6, ny: 208.2, story: 'Die Sonne geht auf – Ihre Solaranlage erzeugt den ersten eigenen Strom.' },
  { id: 'wp', name: 'Wärmepumpe', href: '/warmepumpen/', pre: 'bis zu', num: '75', label: 'weniger Heizkosten', desc: 'Energieeffizient heizen & maximaler Komfort.', hx: 25, hy: 74, part: 'heatpump', time: 'Vormittags', nx: 270, ny: 112.5, story: 'Die Wärmepumpe heizt und bereitet Warmwasser – mit Strom vom eigenen Dach.' },
  { id: 'kl', name: 'Klimaanlage', href: '/klimaange/', pre: '', num: '', label: 'Perfektes Raumklima', desc: 'Intelligente Steuerung für maximale Effizienz und geringeren Stromverbrauch.', hx: 45.2, hy: 58.5, part: 'ac', time: 'Mittags', nx: 426.4, ny: 65.3, story: 'Wenn es draußen am heißesten ist, kühlt die Klimaanlage – genau dann, wenn die Sonne am meisten liefert.' },
  { id: 'wb', name: 'Wallbox', href: '/wallbox/', pre: '', num: '100', label: 'Sonne fürs Auto', desc: 'Laden Sie Ihr Elektroauto mit Sonnenenergie.', hx: 71.9, hy: 62.1, part: 'wallbox', time: 'Nachmittags', nx: 573.6, ny: 65.3, story: 'Überschüssiger Solarstrom fließt ins Auto – Tanken mit Sonne.' },
  { id: 'sp', name: 'Stromspeicher', href: '/stromspeicher/', pre: 'bis zu', num: '85', label: 'Eigenverbrauch', desc: 'Nutzen Sie die Sonne auch abends und nachts.', hx: 81.2, hy: 72.7, part: 'battery', time: 'Abends', nx: 730, ny: 112.5, story: 'Die Sonne geht unter, der Speicher übernimmt – Ihr Haus läuft weiter mit eigenem Strom.' },
  { id: 'ems', name: 'Energiemanagement', href: '/energiemanagement/', pre: 'bis zu', num: '15', label: 'Strom sparen', desc: 'Intelligente Steuerung und 24/7-Monitoring.', hx: 44.5, hy: 71.5, part: 'ems', time: 'Rund um die Uhr', nx: 886.4, ny: 208.2, story: 'Das Energiemanagement steuert alles automatisch – Tag und Nacht, mit 24/7-Monitoring.' },
];
const kpi = (s) => (s.num ? `${s.pre && s.pre !== '+' ? s.pre + ' ' : s.pre}${s.num} % ${s.label}` : s.label);
const num = (s) => (s.num ? `${s.pre && s.pre !== '+' ? `<small>${s.pre} </small>` : s.pre}${s.num}<small>%</small>` : '');

// ---------- isometric objects ----------
const c = 0.866, sn = 0.5, f = (n) => +n.toFixed(1), P = (pts) => pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' ');
function box(x, y, w, d, h, cls = ['t', 'l', 'r']) {
  const F = [x, y], R = [x + w * c, y - w * sn], L = [x - d * c, y - d * sn], B = [L[0] + w * c, L[1] - w * sn], up = ([a, b]) => [a, b - h];
  return `<polygon class="${cls[1]}" points="${P([F, L, up(L), up(F)])}"/><polygon class="${cls[2]}" points="${P([F, R, up(R), up(F)])}"/><polygon class="${cls[0]}" points="${P([up(F), up(R), up(B), up(L)])}"/>`;
}
const onRight = (x, y, u, v) => [x + u * c, y - u * sn - v];
const onLeft = (x, y, u, v) => [x - u * c, y - u * sn - v];
const shadow = (x, y, w, d) => `<ellipse class="shadow" cx="${f(x + (w - d) * c / 2)}" cy="${f(y - (w + d) * sn / 2 + 6)}" rx="${f((w + d) * c / 2 + 10)}" ry="${f((w + d) * sn / 2 + 5)}"/>`;
const parts = {
  pv: () => { const x = 92, y = 132, F = [x, y - 30], w = 78, d = 46;
    const R = [F[0] + w * c, F[1] - w * sn], L = [F[0] - d * c, F[1] - d * sn - 26], B = [L[0] + w * c, L[1] - w * sn]; let g = '';
    for (let i = 1; i < 4; i++) { const t = i / 4; g += `<line class="g" x1="${f(F[0] + (R[0] - F[0]) * t)}" y1="${f(F[1] + (R[1] - F[1]) * t)}" x2="${f(L[0] + (B[0] - L[0]) * t)}" y2="${f(L[1] + (B[1] - L[1]) * t)}"/>`; }
    for (let i = 1; i < 3; i++) { const t = i / 3; g += `<line class="g" x1="${f(F[0] + (L[0] - F[0]) * t)}" y1="${f(F[1] + (L[1] - F[1]) * t)}" x2="${f(R[0] + (B[0] - R[0]) * t)}" y2="${f(R[1] + (B[1] - R[1]) * t)}"/>`; }
    return shadow(x, y + 2, w, d) + `<path class="s" d="M${f(F[0])} ${f(F[1])}V${y}M${f(R[0])} ${f(R[1])}V${f(y - w * sn)}M${f(L[0])} ${f(L[1])}V${f(y - d * sn)}"/>` +
      `<polygon class="r" points="${P([F, R, [R[0], R[1] + 3], [F[0], F[1] + 3]])}"/><polygon class="k" points="${P([F, R, B, L])}"/>${g}`; },
  battery: () => { const x = 100, y = 132; let lines = '';
    for (const v of [22, 44]) { const a = onLeft(x, y, 0, v), b = onLeft(x, y, 26, v); lines += `<line class="g" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`; }
    const led = onLeft(x, y, 13, 58); return shadow(x, y, 34, 26) + box(x, y, 34, 26, 70) + lines + `<circle class="o" cx="${f(led[0])}" cy="${f(led[1])}" r="2.5"/>`; },
  heatpump: () => { const x = 100, y = 124, ctr = onLeft(x, y, 30, 24);
    return shadow(x, y, 24, 60) + box(x, y, 24, 60, 50) + `<ellipse class="k" cx="${f(ctr[0])}" cy="${f(ctr[1])}" rx="13" ry="16" transform="rotate(-30 ${f(ctr[0])} ${f(ctr[1])})"/>` +
      `<path class="ol" d="M${f(x + 40)} ${f(y - 70)}q8 -6 0 -12t0 -12M${f(x + 52)} ${f(y - 76)}q8 -6 0 -12t0 -12"/>`; },
  wallbox: () => { const x = 92, y = 130, head = onLeft(x, y, 6, 52);
    return shadow(x, y, 16, 16) + box(x, y, 16, 16, 78) + box(x - 2, y - 40, 20, 6, 30, ['t', 'k', 'k']) + `<circle class="o" cx="${f(head[0] + 10)}" cy="${f(head[1] + 2)}" r="2.5"/>` +
      `<path class="s" d="M${f(x + 12)} ${f(y - 48)}c20 10 26 28 14 42s-2 22 18 14"/><path class="ol" d="M${f(x + 46)} ${f(y - 4)}h26"/>`; },
  ems: () => { const x = 100, y = 120, hub = [x + 4, y - 22], nodes = [[x - 58, y - 38], [x + 62, y - 46], [x + 40, y + 6], [x - 40, y + 4]];
    return shadow(x, y, 40, 40) + nodes.map(([a, b]) => `<path class="ol" d="M${f(hub[0])} ${f(hub[1])}L${a} ${b}"/><circle class="o" cx="${a}" cy="${b}" r="3.5"/>`).join('') + box(x, y, 40, 40, 14) + `<circle class="o" cx="${f(hub[0])}" cy="${f(hub[1] - 8)}" r="3"/>`; },
  ac: () => { const x = 70, y = 104; let slats = '';
    for (const v of [6, 11]) { const a = onRight(x, y, 0, v), b = onRight(x, y, 72, v); slats += `<line class="g" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`; }
    return box(x, y, 72, 16, 26) + slats + `<path class="ol" d="M${x + 6} ${y + 14}q6 8 0 16t0 16M${x + 30} ${y + 2}q6 8 0 16t0 16M${x + 54} ${y - 10}q6 8 0 16t0 16"/>`; },
};
parts.plan = () => { const x = 100, y = 120, w = 70, d = 56;
  const F = [x, y], R = [x + w * c, y - w * sn], L = [x - d * c, y - d * sn], B = [L[0] + w * c, L[1] - w * sn]; let g = '';
  for (let i = 1; i < 4; i++) { const t = i / 4; g += `<line class="g" x1="${f(F[0] + (R[0] - F[0]) * t)}" y1="${f(F[1] + (R[1] - F[1]) * t)}" x2="${f(L[0] + (B[0] - L[0]) * t)}" y2="${f(L[1] + (B[1] - L[1]) * t)}"/>`; }
  for (let i = 1; i < 3; i++) { const t = i / 3; g += `<line class="g" x1="${f(F[0] + (L[0] - F[0]) * t)}" y1="${f(F[1] + (L[1] - F[1]) * t)}" x2="${f(R[0] + (B[0] - R[0]) * t)}" y2="${f(R[1] + (B[1] - R[1]) * t)}"/>`; }
  const cx = (F[0] + B[0]) / 2, cy = (F[1] + B[1]) / 2;
  return shadow(x, y, w, d) + box(x, y, w, d, 6) + g.replaceAll(`y1="`, `y1="`) + `<ellipse class="ol" cx="${f(cx)}" cy="${f(cy - 6)}" rx="22" ry="12"/><path class="s" d="M${f(cx)} ${f(cy - 40)}V${f(cy - 14)}"/><circle class="o" cx="${f(cx)}" cy="${f(cy - 44)}" r="4"/>`; };
const partSvg = (s, extra = '') => `<svg class="part-svg" viewBox="0 0 200 150" aria-hidden="true"${extra}>${parts[s.part]()}</svg>`;

const steps = [
  { part: 'plan', tag: 'Angebot innerhalb von 1–2 Werktagen', title: 'Anfrage & Planung', text: 'Wir erstellen eine präzise Satellitenanalyse Ihres Daches, entwickeln die optimale Konfiguration und senden Ihnen ein transparentes Angebot.' },
  { part: 'pv', tag: 'Montage in 1–3 Tagen · Eigener Elektromeisterbetrieb', title: 'Installation', text: 'Zum festgelegten Termin installieren wir Ihre Anlage fachgerecht – inklusive der kompletten Elektroinstallation.' },
  { part: 'ems', tag: 'Inbetriebnahme in 1–5 Tagen · 24/7-Kundensupport', title: 'Inbetriebnahme & Betreuung', text: 'Wir nehmen alle Einstellungen vor, prüfen die Notstrom-Option und unterstützen bei der Netzbetreiber-Anmeldung. Danach: kontinuierliche Überwachung.' },
];

const T = [
  { id: 'zw', name: 'Kunde A.', ort: 'Bobingen', yt: 'XXXXXXXXXX1', q: 'So eine Betreuung findet man selten am Bau: Nobil hört zu, geht auf jeden Wunsch ein und liefert eine Lösung, die rundum begeistert.' },
  { id: 'ag', name: 'Kunde', ort: 'Augsburg', yt: 'XXXXXXXXXX2', q: 'Was mich wirklich überzeugt hat, war die Beratung von Nobil. Vom ersten Moment an absolut vertrauensvoll.' },
  { id: 'is', name: 'Kunde B.', ort: 'Bergkirchen', yt: 'XXXXXXXXXX3', q: 'Die Investition hat sich voll und ganz gelohnt! Das SolaX-Power-System mit Notstrombox funktioniert hervorragend und sehr schnell. Diese Lösung habe ich bei Nobil Solar gefunden, und die Zusammenarbeit war zügig und zuverlässig.' },
  { id: 'th', name: 'Kunde C.', ort: 'München', yt: 'XXXXXXXXXX4', q: 'Die Beratung und Umsetzung waren hervorragend; sowohl technisch als auch finanziell wurden alle unsere Anforderungen vollständig erfüllt.' },
  { id: 'mu', name: 'Kunde D.', ort: 'Lehrberg', yt: 'XXXXXXXXXX5', q: 'Die Installation verlief sehr zügig, und alle kleineren Probleme wurden fachgerecht behoben.' },
  // Q13: reads like a SolaX statement, 16:9 video — kept last until the user confirms it
  { id: 'ch', name: 'Christian', ort: 'Sachsen', yt: 'XXXXXXXXXX6', wide: true, q: 'Mit Solax haben wir einen zuverlässigen Partner, der mit vielseitigen Produkten flexible Lösungen für unsere und Ihre Energiewende bietet.' },
];
const ytUrl = (t) => (t.wide ? `https://www.youtube.com/watch?v=${t.yt}` : `https://www.youtube.com/shorts/${t.yt}`);
// Posters self-hosted (task 3b.3, AUDIT 5.10): one frame per video from i.ytimg.com, cropped to 4:5 above the burned-in
// captions, 800×1000 WebP (plain <img>: the video frames fill their box with height: 100%). No Google request before the click.
const poster = (t) => `/assets/images/testimonials/${t.id}.webp`;
const alt = (t) => `Standbild aus dem Kundenvideo${t.name === 'Kunde' ? '' : ` mit ${t.name}`}, ${t.ort}`;
const ytNote = `<p class="kd-note">Beim Abspielen wird das Video von YouTube geladen. <a href="/datenschutzerklarung/">Datenschutz</a></p>`;
const pad = (n) => String(n).padStart(2, '0');

const pct = (v, total) => `${((v / total) * 100).toFixed(2)}%`;
const firstSentence = (q) => { const m = q.match(/^.*?[.!?](?=\s|$)/); return m && m[0].length < q.length ? `${m[0]} …` : q; };
const hq = { lon: 10.8978, lat: 48.3705 };
// dx/dy (map units) move a pin off its exact spot; a hairline leads back to the real location
const PINS = [
  { t: 'zw', lon: 10.8333, lat: 48.2717, dx: -80, dy: 55 },
  { t: 'is', lon: 11.3667, lat: 48.2567, dx: 0, dy: -85 },
  { t: 'th', lon: 11.5755, lat: 48.1374, dx: 60, dy: 40 },
  { t: 'mu', lon: 10.5111, lat: 49.3467, dx: 0, dy: 0 },
].map((p) => { const [x, y] = project(p.lon, p.lat); return { ...p, ...T.find((t) => t.id === p.t), x, y }; });
const [hx, hy] = project(hq.lon, hq.lat);
const { W: MW, H: MH } = mapSize;
const leaders = PINS.filter((p) => p.dx || p.dy).map((p) => `
                <path class="lead" d="M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${(p.x + p.dx).toFixed(1)} ${(p.y + p.dy).toFixed(1)}"/><circle class="spot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5"/>`).join('');

// product = the real (licensed) product cut-out for the „Studio" tiles; fit = its box inside the tile stage (inset, % of the
// stage: top right bottom left) so six very different photos read at one visual size
const QZ_SERVICES = [
  { v: 'pv', part: 'pv', name: 'Photovoltaik', product: { img: 'products/pv-module-full-black', w: 1288, h: 1800, model: 'Full-Black-Modul', fit: '8% 28% 20%' } },
  { v: 'battery', part: 'battery', name: 'Stromspeicher', product: { img: 'products/fronius-reserva', w: 1200, h: 1200, model: 'Fronius Reserva', fit: '4% 14% 18%' } },
  { v: 'wallbox', part: 'wallbox', name: 'Wallbox', product: { img: 'products/fronius-wattpilot-flex', w: 1200, h: 1200, model: 'Fronius Wattpilot Flex', fit: '12% 21% 22%' } },
  { v: 'heatpump', part: 'heatpump', name: 'Wärmepumpe', product: { img: 'products/bosch-compress-5800i', w: 1200, h: 874, model: 'Bosch Compress', fit: '24% 14% 23%' } },
  { v: 'ac', part: 'ac', name: 'Klimaanlage', product: { img: 'products/bosch-climate-7000i-innen', w: 1160, h: 400, model: 'Bosch Climate 7000i', fit: '20% 6% 30%' } }, // NEU – not in the live quiz, Nobil offers it
  { v: 'management', part: 'ems', name: 'Energiemanagement', product: { img: 'products/fronius-gen24', w: 1200, h: 1200, model: 'Fronius GEN24', fit: '12% 18% 21%' } },
];

const answer = (lines) => {
  let html = '', list = [];
  const flush = () => { if (list.length) { html += `<ul>${list.map((li) => `<li>${li}</li>`).join('')}</ul>`; list = []; } };
  for (const line of lines) {
    if (line.startsWith('- ')) list.push(line.slice(2));
    else { flush(); html += `<p>${line}</p>`; }
  }
  flush();
  return html;
};
const FAQ_PAGES = [['Photovoltaik', '/photovoltaik/'], ['Wärmepumpe', '/warmepumpen/'], ['Stromspeicher', '/stromspeicher/'], ['Wallbox', '/wallbox/'], ['Klimaanlage', '/klimaange/'], ['Energiemanagement', '/energiemanagement/']];

export { FAQ, FAQ_PAGES, MH, MW, P, PINS, QZ_SERVICES, S, T, alt, answer, box, c, extras, f, firstSentence, house, houseX, hq, hx, hy, kpi, leaders, mapSize, mapSvg, num, onLeft, onRight, pad, partSvg, parts, pct, poster, project, root, shadow, sn, steps, ytNote, ytUrl };
