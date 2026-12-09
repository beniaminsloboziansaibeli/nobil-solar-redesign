// Service page template (task 3.2) — one function per section, fed by a data object from tools/proto/services/<slug>.mjs.
// Shared sections come from the Home source (home.mjs) so both stay identical: Ablauf, Kundenstory, Quiz, FAQ & Kontakt.
// Variants for the user to choose live here too (hero A/B, energy flow scroll/tabs) → gen-service.mjs builds both pages.
import { box, FAQ_PAGES, house as rawHouse } from './home-data.mjs';
import { HOUSE2, VIEW2, VIEWS2 } from './house2.mjs';
import { ablaufSection, faqSection, HOME, icon, kundenSection, pic, quizSection, stars, TEL } from './home.mjs';
import { logo, PARTNERS } from './about.mjs';
import { COMPANY_BENEFITS } from './services/shared.mjs';
import { hx, hy, MH, MW, mapSvg, pct, poster, project, T, alt as tAlt } from './home-data.mjs';

const media = (m, { dark = false, ratio = '4 / 5' } = {}) =>
  `<div class="media-ph${dark ? ' media-ph--dark' : ''} is-proto" data-media="${m.id} · ${ratio.replaceAll(' ', '')}" style="--ratio: ${ratio}" role="img" aria-label="${m.alt} (Platzhalter)">${icon('map-pin')}</div>`;

// Hero photo (S1–S6, illustrative — docs/MEDIA-PROMPTS.md): LCP image, so eager + high priority; 1280/2560 widths.
// m.pos = horizontal object-position that keeps the subject visible in the narrow phone crop.
const heroImg = (m) => {
  const src = (ext) => `/assets/images/${m.img}-1280.${ext} 1280w, /assets/images/${m.img}.${ext} ${m.w}w`;
  return `<picture class="svc-hero__img"><source type="image/avif" srcset="${src('avif')}" sizes="100vw"><img src="/assets/images/${m.img}.webp" srcset="${src('webp')}" sizes="100vw" width="${m.w}" height="${m.h}" alt="${m.alt}" fetchpriority="high" decoding="async"${m.pos ? ` style="--pos: ${m.pos}"` : ''}></picture>`;
};

const breadcrumb = (s) => `<nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="${s.url}" aria-current="page">${s.name}</a></li></ol>
          </nav>`;

const fact = (f) => `<li class="svc-facts__item">
            <span class="svc-facts__num">${f.pre ? `<small>${f.pre} </small>` : ''}${f.num}${f.unit ? `<small>${f.unit}</small>` : ''}${f.star ? `<span class="rating__stars" aria-hidden="true">${icon('star')}</span>` : ''}</span>
            <span class="svc-facts__label">${f.label}</span>
          </li>`;
const facts = (s) => `<ul class="svc-facts">
          ${s.hero.facts.map(fact).join('\n          ')}
        </ul>`;

const heroText = (s) => `${breadcrumb(s)}
          <p class="eyebrow">${s.hero.eyebrow}</p>
          <h1 class="svc-hero__title" id="hero-title">${s.hero.h1}</h1>
          <p class="svc-hero__lead">${s.hero.lead}</p>
          <div class="svc-hero__actions"><a class="btn" href="#quiz">Kostenlose Beratung</a><span class="svc-hero__call">oder anrufen: ${TEL}</span></div>`;

// ---------- Hero A „Hell": text left, product photo (S1) right, key facts under a hairline — calm, light, fast ----------
const heroLight = (s) => `<section class="svc-hero" aria-labelledby="hero-title">
      <div class="container">
        <div class="svc-hero__grid">
          <div class="svc-hero__text">
          ${heroText(s)}
          </div>
          <div class="svc-hero__media">${media(s.hero.media)}</div>
        </div>
        ${facts(s)}
      </div>
    </section>`;

// ---------- Hero B „Foto": full-bleed photo (S1, dark placeholder) with white type, facts on a white strip below ----------
const heroPhoto = (s) => `<section class="svc-hero svc-hero--photo" aria-labelledby="hero-title">
      <div class="svc-hero__band on-dark">
        ${s.hero.media.img ? heroImg(s.hero.media) : media(s.hero.media, { dark: true, ratio: '16 / 9' })}
        <div class="container svc-hero__text">
          ${heroText(s)}
        </div>
      </div>
      <div class="container">
        ${facts(s)}
      </div>
    </section>`;

// ---------- Energy flow (the page's wow): the house through one day; every stop switches the flows on the house ----------
// Scene = the Home house without its sun + flows, plus mast (Netz), wallbox and one flow path per connection.
const f1 = (n) => +n.toFixed(1);
const at = (x, y) => `left:${f1((x / 400) * 100)}%;top:${f1(((y + 20) / 350) * 100)}%`; // viewBox 0 -20 400 350
const FLOWS = {
  'pv-home': 'M226 132 211 160 200 190V252',
  'pv-batt': 'M268 140 300 158V236L316 245',
  'pv-car': 'M262 154V226L270 231',
  'pv-grid': 'M176 136 132 146H90',
  'batt-home': 'M316 252 300 243 238 260',
};
const scene = (stops) => `<div class="ef__art">
          <svg class="ef-scene ill-house" viewBox="0 -20 400 350" aria-hidden="true">
            <g class="ef-sun"><circle class="ef-sun__halo" r="32"/><circle class="ef-sun__core" r="14"/></g>
            ${rawHouse
              .replace(/<svg[^>]*>/, '').replace('</svg>', '')
              .replace(/<circle class="halo"[^>]*\/>\s*<circle class="sun"[^>]*\/>/, '')
              .replace(/\s*<path class="flow"[^>]*\/>/g, '')
              .replaceAll('class="detail"', 'class="dt"')
              .trim()}
            <path class="ef-mast" d="M78 210V140M64 150l28-8M67 163l22-6"/>
            <path class="ef-cut" d="M96 138l12 12M108 138l-12 12"/>
            ${box(268, 272, 10, 7, 36, ['roof', 'roof-back', 'roof'])}<circle class="ef-led" cx="263" cy="246" r="2"/>
            ${Object.entries(FLOWS).map(([id, d]) => `<path class="flow ef-flow${stops[0].flows.includes(id) ? ' is-on' : ''}" data-flow="${id}" d="${d}"/>`).join('\n            ')}
          </svg>
          <span class="ef-label" style="${at(240, 66)}">Solarmodule</span>
          <span class="ef-label" style="${at(70, 124)}">Netz</span>
          <span class="ef-label" style="${at(236, 318)}">Wallbox</span>
          <span class="ef-label" style="${at(338, 278)}">Speicher</span>
          </div>
          <p class="ef-clock" aria-hidden="true">${stops.map((st, i) => `<span data-ef-time="${st.id}"${i ? '' : ' class="is-active"'}>${st.time}</span>`).join('')}</p>`;

// labels of the 3D house — terms as on the live site / main menu (Stromspeicher, Stromnetz: user 2026-10-10)
const PARTS3D = [['pv', 'Solarmodule'], ['inverter', 'Wechselrichter'], ['battery', 'Stromspeicher'], ['hp', 'Wärmepumpe'], ['wallbox', 'Wallbox'], ['grid', 'Stromnetz']];

// v2 (✓ user 2026-10-07 „more beautiful"): 3D house (lazy) over the light SVG house, warm sky + the logo dot as a soft sun.
// `views`: views of the light house in the DOM (final page: the chosen one; kombi: all, <html data-hview> picks)
const scene2 = (stops, views) => `<div class="ef__sky" aria-hidden="true"><span class="ef__sun"></span></div>
          <div class="ef__3d" data-module="house3d" data-walls="fachwerk" data-min-width="60rem" aria-hidden="true"><canvas></canvas>
            ${PARTS3D.map(([id, t], i) => `<span class="ef3d-label" data-label="${id}" data-n="${i + 1}"><span>${t}</span></span>`).join('\n            ')}
          </div>
          ${views.map((v) => `<div class="ef__art ef__art--v2" data-view="${v}" aria-hidden="true">
          ${HOUSE2[v].svg(stops[0].flows)}
          ${HOUSE2[v].markers.map(([id, pos], i) => `<span class="ef2-marker" data-label="${id}" data-n="${i + 1}" style="${pos}"></span>`).join('\n          ')}
          </div>`).join('\n          ')}
          <ol class="ef3d-legend" aria-label="Komponenten">${PARTS3D.map(([id, t], i) => `<li data-label="${id}"><span aria-hidden="true">${i + 1}</span>${t}</li>`).join('')}</ol>
          <p class="ef-clock" aria-hidden="true">${stops.map((st, i) => `<span data-ef-time="${st.id}"${i ? '' : ' class="is-active"'}>${st.time}</span>`).join('')}</p>`;

// WordPress theme (task 4.4): the same house without a start state (module energyflow sets the flows from the first
// stop) → written to theme/nobil-v2/art/ by gen-theme-art.mjs; the clock (stop times) is rendered by PHP.
export const efHouseArt = () => scene2([{ flows: [] }], [VIEW2]).replace(/\s*<p class="ef-clock"[\s\S]*$/, '');

// every stop carries its scene state (flows, sun, grid) — module energyflow copies it to the stage
const stop = (st, i, n, tabs) => `<li class="ef-stop" data-ef-step="${st.id}" data-flows="${(st.flows || []).join(' ')}" data-sun="${st.sun}"${st.level != null ? ` data-level="${st.level}"` : ''}${st.state ? ` data-state="${st.state}"` : ''}${st.gridOff ? ' data-grid-off' : ''}${tabs ? ` id="ef-${st.id}"` : ''}>
              <span class="ef-stop__meta"><span class="ef-stop__n">${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span> ${st.time}</span>
              <h3>${st.title}</h3>
              <p>${st.text}</p>${st.list ? `
              <ul class="ef-stop__list">${st.list.map((li) => `<li>${li}</li>`).join('')}</ul>` : ''}${st.link ? `
              <a class="link-arrow" href="${st.link[1]}">${st.link[0]} ${icon('arrow-right')}</a>` : ''}
            </li>`;

// Klimaanlage (DESIGN §7c: no energy flow — the room's climate changes colour per stop). data-sun carries the mood
// (cool | warm | fresh | dry | solar); CSS cross-fades one air layer per mood (opacity only) + the air streams.
const MOODS = ['cool', 'warm', 'fresh', 'dry', 'solar'];
const climate = (s, stops) => `<div class="ef-climate" aria-hidden="true">
            ${MOODS.map((m) => `<span class="ef-climate__air ef-climate__air--${m}"></span>`).join('')}
            <figure class="ef-climate__unit">${pic(s.flow.image.name, s.flow.image.w, s.flow.image.h, '')}</figure>
            <svg class="ef-climate__streams" viewBox="0 0 400 120"><path d="M60 10c20 30 60 30 80 60s60 30 80 50"/><path d="M150 10c20 30 60 30 80 60s60 30 80 50"/><path d="M240 10c20 30 60 30 80 60s40 25 60 40"/></svg>
            ${stops.map((st) => `<span class="ef-climate__mode" data-mode="${st.sun}">${st.title}</span>`).join('')}
          </div>
          <p class="ef-clock" aria-hidden="true">${stops.map((st, i) => `<span data-ef-time="${st.id}"${i ? '' : ' class="is-active"'}>${st.time}</span>`).join('')}</p>`;

// Stromspeicher (task 3.10b): a big battery between the sun and the house. Each stop sets the charge level (data-level,
// illustrative) and the state line; flows = the same ids as the house (pv-batt, pv-home, batt-home), grid cut on power loss.
const flowLine = (id, cls = '') => `<span class="bat-line ${cls} ef-flow" data-flow="${id}"><i></i></span>`;
const battery = (stops) => `<div class="bat-stage">
            <div class="bat-stage__row">
              <div class="bat-stage__node bat-stage__node--sun"><span class="bat-stage__sun"></span><span class="bat-stage__label">Solarmodule</span></div>
              ${flowLine('pv-batt')}
              <div class="bat-stage__cell"><span class="bat-stage__fill"></span><span class="bat-stage__ticks"></span></div>
              ${flowLine('batt-home')}
              <div class="bat-stage__node bat-stage__node--home">${icon('house')}<span class="bat-stage__label">Ihr Haus</span></div>
            </div>
            <p class="bat-stage__level"><span data-level-out>${stops[0].level}</span><small>%</small></p>
            <p class="bat-stage__state" data-state-out>${stops[0].state}</p>
            <div class="bat-stage__grid"><svg class="bat-stage__mast" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2 6.5 22M12 2l5.5 20M8.6 14.5h6.8M10 9h4M5 6h14"/></svg><span class="bat-stage__label">Stromnetz</span><span class="bat-stage__cut"></span></div>
          </div>`;

// Wärmepumpe (task 3.10b): „1 kWh Strom + Umweltwärme = 3–5 kWh Wärme" (live FAQ) built from blocks, one row per stop.
// data-sun = phase (air | power | heat | solar) — CSS shows the rows up to the phase.
const blocks = (n, cls, dashed = 0) => Array.from({ length: n + dashed }, (_, i) => `<span class="heat-block ${cls}${i >= n ? ' heat-block--maybe' : ''}" style="--i:${i}"></span>`).join('');
const heat = () => `<div class="heat-stage">
            <div class="heat-row heat-row--air"><span class="heat-row__label">Umweltwärme<small>kostenlos aus der Luft</small></span><span class="heat-row__blocks">${blocks(2, 'heat-block--air', 2)}</span></div>
            <div class="heat-row heat-row--power"><span class="heat-row__label">Strom<small>1 kWh</small></span><span class="heat-row__blocks">${blocks(1, 'heat-block--power')}<span class="heat-row__sun" aria-hidden="true"></span></span></div>
            <div class="heat-row heat-row--heat"><span class="heat-row__label">Heizwärme<small>3 bis 5 kWh</small></span><span class="heat-row__blocks">${blocks(3, 'heat-block--heat', 2)}</span></div>
            <p class="heat-stage__sum"><span>1 kWh</span>${icon('arrow-right')}<span><b>3–5</b> kWh</span></p>
          </div>`;

// Wallbox (task 3.10b): sun → wallbox → car, the car's charge per stop (data-level, illustrative) and, as the fact under
// it, the charging time of a household socket vs. a wallbox (live: „verkürzt die Ladezeit um bis zu 50 %").
const charge = (stops) => `<div class="bat-stage chg-stage">
            <div class="bat-stage__row">
              <div class="bat-stage__node bat-stage__node--sun"><span class="bat-stage__sun"></span><span class="bat-stage__label">Solarmodule</span></div>
              ${flowLine('pv-car')}
              <div class="bat-stage__node chg-stage__box"><span class="chg-stage__wb"><i></i></span><span class="bat-stage__label">Wallbox</span></div>
              ${flowLine('wb-car')}
              <div class="bat-stage__node chg-stage__car">
                <svg class="chg-stage__svg" viewBox="0 0 120 52" aria-hidden="true"><path d="M6 38V28l10-3 14-13h44l18 13 18 4v9"/><circle cx="30" cy="40" r="7"/><circle cx="92" cy="40" r="7"/><path d="M37 40h48"/></svg>
                <span class="chg-stage__bar"><i></i></span>
                <span class="bat-stage__label">Ihr E-Auto</span>
              </div>
            </div>
            <p class="bat-stage__level"><span data-level-out>${stops[0].level}</span><small>%</small></p>
            <p class="bat-stage__state" data-state-out>${stops[0].state}</p>
            <div class="chg-compare">
              <p class="chg-compare__title">Ladezeit im Vergleich</p>
              <div class="chg-compare__row"><span>Haushaltssteckdose</span><span class="chg-compare__bar chg-compare__bar--socket"></span></div>
              <div class="chg-compare__row"><span>Wallbox</span><span class="chg-compare__bar chg-compare__bar--wb"></span><b>bis zu 50 % kürzer</b></div>
            </div>
            <div class="bat-stage__grid"><svg class="bat-stage__mast" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2 6.5 22M12 2l5.5 20M8.6 14.5h6.8M10 9h4M5 6h14"/></svg><span class="bat-stage__label">Stromnetz – günstiger Tarif</span>${flowLine('grid-car', 'bat-line--short')}</div>
          </div>`;

// Energiemanagement (task 3.10b): the „brain" — SMARTFOX in the middle (user 2026-11-19, was Nobil.Pro), the parts around it; per stop the lines that carry
// energy light up (direction = into / out of the hub). An app-like view, no house.
const HUB = [
  ['pv', 'Solarmodule', 200, 48], ['batt', 'Stromspeicher', 64, 150], ['hp', 'Wärmepumpe', 336, 150],
  ['car', 'Wallbox &amp; E-Auto', 92, 312], ['grid', 'Stromnetz', 308, 312],
];
const hub = (stops) => `<div class="hub-stage">
            <svg class="hub-stage__lines" viewBox="0 0 400 380" aria-hidden="true">
              ${HUB.map(([id, , x, y]) => `<path class="hub-line" d="M${x} ${y}L200 190"/><path class="hub-flow ef-flow" data-flow="${id}-in" d="M${x} ${y}L200 190"/><path class="hub-flow ef-flow" data-flow="${id}-out" d="M200 190L${x} ${y}"/>`).join('\n              ')}
            </svg>
            <span class="hub-stage__core"><b>SMARTFOX</b><small>Energiemanager</small></span>
            ${HUB.map(([id, label, x, y]) => `<span class="hub-stage__node hub-stage__node--${id}" style="left:${(x / 4).toFixed(1)}%;top:${((y / 380) * 100).toFixed(1)}%"><i></i>${label}</span>`).join('\n            ')}
            <p class="bat-stage__state hub-stage__state" data-state-out>${stops[0].state}</p>
          </div>`;

// ---------- Notstrom (2026-11-13): the power cut is the page's wow — three variants, the same stops drive them ----------
// A „Straße" (.ef--street, scroll): a row of houses; on the cut the neighbours go dark, yours keeps its light.
const HOUSES = [[12, 44, 46], [66, 52, 40], [176, 0, 0], [282, 48, 42], [340, 42, 48]]; // x, width, wall height (2 = yours)
const win = (x, y) => `<rect class="st-win" x="${x}" y="${y}" width="7" height="9"/>`;
const neighbour = ([x, w, h], i) => {
  const top = 150 - h;
  return `<g class="st-house" style="--i:${i}"><path class="st-roof" d="M${x - 3} ${top}L${x + w / 2} ${top - w * 0.42}L${x + w + 3} ${top}Z"/><rect class="st-wall" x="${x}" y="${top}" width="${w}" height="${h}"/>${win(x + w * 0.22, top + 9)}${win(x + w * 0.62, top + 9)}${h > 41 ? win(x + w * 0.22, top + 26) + win(x + w * 0.62, top + 26) : ''}</g>`;
};
const street = (stops) => `<div class="st-stage" aria-hidden="true">
            <svg class="st-scene" viewBox="0 0 400 190">
              <circle class="st-sun" cx="352" cy="34" r="11"/>
              <path class="st-wire" d="M0 92Q40 100 80 92T160 92T240 92T320 92T400 92"/>
              <path class="st-pole" d="M80 92V150M240 92V150M320 92V150M73 95h14M233 95h14M313 95h14"/>
              ${HOUSES.filter((h, i) => i !== 2).map((h, i) => neighbour(h, i)).join('\n              ')}
              <defs><radialGradient id="st-glow"><stop offset="0" stop-color="currentColor" stop-opacity="1"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>
              <g class="st-mine">
                <ellipse class="st-glow" cx="200" cy="112" rx="96" ry="62" fill="url(#st-glow)"/>
                <path class="st-roof st-roof--mine" d="M142 100L168 64H232L258 100Z"/>
                ${[0, 1, 2].map((i) => `<path class="st-pv" d="M${172 + i * 19} 94L${185 + i * 17} 70H${200 + i * 17}L${189 + i * 19} 94Z"/>`).join('')}
                <rect class="st-wall st-wall--mine" x="150" y="100" width="100" height="50"/>
                <rect class="st-win st-win--mine" x="162" y="110" width="16" height="16"/><rect class="st-win st-win--mine" x="222" y="110" width="16" height="16"/>
                <rect class="st-win st-win--mine" x="188" y="110" width="24" height="40"/>
                <rect class="st-box" x="254" y="118" width="13" height="32"/><rect class="st-gw" x="254" y="105" width="13" height="10"/>
              </g>
              <path class="st-cut" d="M118 86l10 10M128 86l-10 10"/>
              <path class="st-ground" d="M0 150H400"/>
            </svg>
            <span class="st-label st-label--mine">Ihr Haus mit Sigen Energy Gateway</span>
            <p class="st-ms"><span class="st-ms__num">0</span><small>ms</small><span class="st-ms__label">Unterbrechung</span></p>
          </div>
          <p class="bat-stage__state st-state" data-state-out>${stops[0].state}</p>`;

// WordPress: the street stage without the state line (PHP prints it from the first stop) → theme/nobil-v2/art/ef-street.html
export const efStreetArt = () => street([{ state: '' }]).replace(/\s*<p class="bat-stage__state st-state"[\s\S]*$/, '');

// B „Schalter" (.ef--switch, buttons): grid, sun and battery around the gateway; the visitor cuts the grid himself
const GW = [['grid', 'Stromnetz', 56, 120], ['pv', 'Solaranlage', 200, 24], ['batt', 'SigenStor', 200, 216], ['home', 'Ihr Haus', 344, 120]];
const gateway = (stops) => `<div class="hub-stage gw-stage">
            <svg class="hub-stage__lines" viewBox="0 0 400 240" aria-hidden="true">
              ${GW.map(([id, , x, y]) => `<path class="hub-line" d="M${x} ${y}L200 120"/>${id === 'home' ? `<path class="hub-flow ef-flow" data-flow="gw-home" d="M200 120L${x} ${y}"/>` : `<path class="hub-flow ef-flow" data-flow="${id}-gw" d="M${x} ${y}L200 120"/>`}`).join('\n              ')}
              <path class="gw-cut" d="M112 112l14 14M126 112l-14 14"/>
            </svg>
            <span class="hub-stage__core gw-stage__core"><b>Gateway</b><small>Sigen</small></span>
            ${GW.map(([id, label, x, y]) => `<span class="hub-stage__node gw-stage__node--${id}" style="left:${(x / 4).toFixed(1)}%;top:${((y / 240) * 100).toFixed(1)}%"><i></i>${label}</span>`).join('\n            ')}
            <p class="st-ms gw-stage__ms"><span class="st-ms__num">0</span><small>ms</small><span class="st-ms__label">Unterbrechung</span></p>
            <p class="bat-stage__state hub-stage__state" data-state-out>${stops[0].state}</p>
          </div>`;

// C „Stoppuhr" (.ef--timer, buttons): a usual backup vs. the gateway — the lamp of the first flickers off, the second stays
const lamp = () => '<svg class="tm-lamp" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg>';
const timer = (stops) => `<div class="tm-stage">
            <div class="tm-row tm-row--usual">
              <span class="tm-row__lamp">${lamp()}</span>
              <span class="tm-row__name">Herkömmlicher Ersatzstrom<small>Umschalten im Sekundenbereich</small></span>
              <span class="tm-row__bar" aria-hidden="true"><i></i></span>
              <span class="tm-row__out" aria-hidden="true"><b>Router startet neu</b></span>
            </div>
            <div class="tm-row tm-row--sigen">
              <span class="tm-row__lamp">${lamp()}</span>
              <span class="tm-row__name">Sigen Energy Gateway<small>0 ms Unterbrechung</small></span>
              <span class="tm-row__bar" aria-hidden="true"><i></i></span>
              <span class="tm-row__out" aria-hidden="true"><b>Alles läuft weiter</b></span>
            </div>
            <p class="bat-stage__state tm-state" data-state-out>${stops[0].state}</p>
          </div>`;

const flowSection = (s, mode = 'scroll', house = 'v2', views = [VIEW2]) => {
  const { stops } = s.flow;
  const tabs = mode === 'tabs';
  const isClimate = s.flow.theme === 'climate';
  const theme = s.flow.theme || '';
  const dark = ['battery', 'heat', 'charge', 'hub', 'street', 'switch', 'timer'].includes(theme); // the bold, contrasting band (user 2026-10-13: „ceva contrast, gustos")
  return `<section class="section ef ef--${mode}${theme ? ` ef--${theme}` : ''}${dark ? ' ef--dark on-dark' : ''}" id="energiefluss" aria-labelledby="ef-title" data-module="energyflow" data-sun="${stops[0].sun}">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">${s.flow.eyebrow}</p>
          <h2 id="ef-title">${s.flow.title}</h2>${s.flow.intro ? `
          <p>${s.flow.intro}</p>` : ''}
        </div>
        <div class="ef__body">
          <div class="ef__stage${house === 'v2' && !isClimate ? ' ef__stage--v2' : ''}">
          ${isClimate ? climate(s, stops) : theme === 'battery' ? battery(stops) : theme === 'charge' ? charge(stops) : theme === 'hub' ? hub(stops) : theme === 'street' ? street(stops) : theme === 'switch' ? gateway(stops) : theme === 'timer' ? timer(stops) : theme === 'heat' ? heat() : house === 'v2' ? scene2(stops, views) : scene(stops)}
          </div>
          <div class="ef__side">${tabs ? `
            <div class="ef__picks" role="group" aria-label="${s.flow.picksLabel || 'Tageszeit wählen'}">
              ${stops.map((st) => `<button class="ef__pick" type="button" data-ef-pick="${st.id}" aria-controls="ef-${st.id}" aria-pressed="false">${st.time}</button>`).join('\n              ')}
            </div>` : ''}
            <ol class="ef__stops">
            ${stops.map((st, i) => stop(st, i, stops.length, tabs)).join('\n            ')}
            </ol>
          </div>
        </div>
      </div>
    </section>`;
};

// ---------- Produkte: the module types as three key figures (no cards), photo + intro on top ----------
// the .specs / .prod-lineup lists scroll sideways on phones → tabindex + label, so they scroll by keyboard too (5.2 axe)
const spec = (it) => `<li class="specs__item">
            ${it.num ? `<p class="specs__num">${it.pre ? `<small>${it.pre} </small>` : ''}${it.num}<small>${it.unit || ''}</small></p>
            <p class="specs__label">${it.label}</p>
            ` : ''}<h3 class="specs__name">${it.name}</h3>${it.text ? `
            <p class="specs__text">${it.text}</p>` : ''}${it.facts ? `
            <ul class="specs__facts">${it.facts.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
          </li>`;
const products = (s) => {
  const p = s.products;
  if (!p) return '';
  return `<section class="section" id="module" aria-labelledby="module-title">
      <div class="container">
        <div class="products__head">
          <div class="section-head">
            <h2 id="module-title">${p.title}</h2>
            ${p.intro.map((t) => `<p>${t}</p>`).join('\n            ')}
            <a class="btn btn--secondary" href="#quiz">${p.cta}</a>
          </div>
          <figure class="products__img">${pic(p.image.name, p.image.w, p.image.h, p.image.alt)}</figure>
        </div>${p.items?.length ? `
        <ul class="specs" tabindex="0" aria-labelledby="module-title">
          ${p.items.map(spec).join('\n          ')}
        </ul>` : ''}${p.models?.length ? `
        ${p.modelsTitle ? `<h3 class="products__sub">${p.modelsTitle}</h3>` : ''}
        <ul class="specs specs--models" tabindex="0" aria-labelledby="module-title">
          ${p.models.map(spec).join('\n          ')}
        </ul>` : ''}${p.note ? `
        <p class="products__note">${p.note}</p>` : ''}
      </div>
    </section>`;
};

// ---------- Produkte, variants (2026-10-21, open): real product shots per page — placeholders until the owners send them ----------
// Shared bits: the product on a quiet field (cut-out melts in via multiply), a brand slot (logo later), partner logos.
// img.fill: the manufacturer only has close-up packshots (Daikin) → the photo fills the field instead of standing in it
const stage = (img, id = 'PR') => (img
  ? `<figure class="prod-stage${img.fill ? ' prod-stage--fill' : ''}">${pic(img.name, img.w, img.h, img.alt)}</figure>`
  : `<figure class="prod-stage prod-stage--empty">${media({ id, alt: 'Produktfoto' }, { ratio: '4 / 5' })}</figure>`);
const brandSlot = (it) => (it.brand ? `<p class="prod-brand">${it.brand}</p>` : '<p class="prod-brand is-proto">Hersteller · Modell</p>');
const brandLogos = (files) => `<ul class="prod-logos" aria-label="Hersteller">${files.map((f) => logo(PARTNERS.find(([file]) => file === f))).join('')}</ul>`;
// a range („6,3–“ + „15,8“) reads as one figure — only words („bis“, „<“) stay small in front (review 2026-11-19)
const asRange = (it) => (/[–-]$/.test(it.pre || '') ? { ...it, pre: '', num: `${it.pre}${it.num}` } : it);
const keyFigure = (raw) => { const it = asRange(raw); return `<p class="specs__num">${it.pre ? `<small>${it.pre} </small>` : ''}${it.num}<small>${it.unit || ''}</small></p>
              <p class="specs__label">${it.label}</p>`; };
const factList = (it) => `<ul class="specs__facts">${it.facts.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const productsHead = (p, { title = p.title, intro = p.intro, id = 'module-title' } = {}) => `<div class="section-head section-head--split section-head--top">
          <h2 id="${id}">${title}</h2>
          ${[intro].flat().length ? `<div>${[intro].flat().map((t) => `<p>${t}</p>`).join('')}</div>` : ''}
        </div>`;
const productsNote = (p) => (p.note ? `<p class="products__note">${p.note}</p>` : '');

// B „Modell-Tabs": one module at a time — big product field left, brand + key figure + facts right (EKD/Senec)
const productsTabs = (s) => {
  const p = s.products;
  return `<section class="section" id="module" aria-labelledby="module-title">
      <div class="container">
        ${productsHead(p)}
        <div class="tabs prod-tabs" data-module="tabs">
          <div class="tabs__list" role="tablist" aria-label="Modulvarianten">${p.items.map((it, i) => `<button class="tabs__tab" type="button" role="tab" id="pm-tab-${i}" aria-controls="pm-panel-${i}" aria-selected="${i === 0}"><span class="tabs__name">${it.name}</span><span class="tabs__meta">${it.pre ? `${it.pre} ` : ''}${it.num}${(it.unit || '').trim() ? ` ${it.unit.trim()}` : ''} ${it.label}</span></button>`).join('')}</div>
          ${p.items.map((it, i) => `<div class="tabs__panel prod-tabs__panel" role="tabpanel" id="pm-panel-${i}" aria-labelledby="pm-tab-${i}"${i ? ' hidden' : ''}>
            ${stage(it.img)}
            <div class="prod-tabs__body">
              ${brandSlot(it)}
              <h3 class="prod-name">${it.name}</h3>
              ${keyFigure(it)}
              ${factList(it)}
              <a class="btn btn--secondary" href="#quiz">${p.cta}</a>
            </div>
          </div>`).join('\n          ')}
        </div>
        ${productsNote(p)}
      </div>
    </section>`;
};

// C „System": the whole PV system as four components, each with its partner logos — then the module figures
const productsSystem = (s) => {
  const p = s.products;
  return `<section class="section" id="module" aria-labelledby="module-title">
      <div class="container">
        ${productsHead(p, { title: p.system.title, intro: p.system.intro })}
        <ul class="prod-system">
          ${p.system.parts.map((c) => `<li class="prod-system__item">
            ${stage(c.img, c.media)}
            <h3 class="prod-name">${c.name}</h3>
            <p class="prod-text">${c.text}</p>
            ${brandLogos(c.brands)}
          </li>`).join('\n          ')}
        </ul>
        <h3 class="products__sub">${p.title}</h3>
        <ul class="specs" tabindex="0" aria-labelledby="module-title">
          ${p.items.map(spec).join('\n          ')}
        </ul>
        ${productsNote(p)}
      </div>
    </section>`;
};

// D „Modellreihe": products side by side like a line-up (1komma5/Apple) — rail on phones. p.lineup = real products
// (photo + brand, key figure optional) with the page's key figures below; without it the module types themselves (PV).
const productsLineup = (s) => {
  const p = s.products;
  const list = p.lineup || p.items;
  return `<section class="section" id="module" aria-labelledby="module-title">
      <div class="container">
        ${p.lineupPhoto ? `<div class="prod-head">
          <div class="section-head"><h2 id="module-title">${p.title}</h2>${[p.lineupIntro || p.intro].flat().map((t) => `<p>${t}</p>`).join('')}</div>
          <figure class="prod-head__img"${p.lineupPhoto.pos ? ` style="--pos: ${p.lineupPhoto.pos}"` : ''}>${pic(p.lineupPhoto.name, p.lineupPhoto.w, p.lineupPhoto.h, p.lineupPhoto.alt)}</figure>
        </div>` : productsHead(p, { intro: p.lineupIntro || p.intro })}
        <ul class="prod-lineup" tabindex="0" aria-labelledby="module-title">
          ${list.map((it) => `<li class="prod-lineup__item">
            ${stage(it.img, it.media)}
            ${brandSlot(it)}
            <h3 class="prod-name">${it.name}</h3>
            ${it.num ? keyFigure(it) : ''}${it.text ? `<p class="prod-text">${it.text}</p>` : ''}
            ${it.facts ? factList(it) : ''}
          </li>`).join('\n          ')}
        </ul>${p.lineup && p.items?.length && !p.lineupOnly ? `${p.restTitle ? `
        <h3 class="products__sub">${p.restTitle}</h3>` : ''}
        <ul class="specs" tabindex="0" aria-labelledby="module-title">
          ${p.items.map(spec).join('\n          ')}
        </ul>` : ''}
        <div class="prod-lineup__foot">${p.more ? `<p class="prod-text">${p.more}</p>` : ''}<a class="btn" href="#quiz">${p.cta}</a>${productsNote(p)}</div>
      </div>
    </section>`;
};

// ---------- E „Marken" / F „Marken-Tabs" (2026-11-12): 2–3 brands instead of anonymous module types; models inside ----------
// p.brands[].models[] carry the datasheet figures; the comparison table is built from the same data (no second source).
// no partner logo on file (e.g. Sigenergy — not on the „Über uns“ logo wall): the name as a word mark
const brandLogo = (b) => {
  const entry = PARTNERS.find(([file]) => file === b.logo);
  return entry ? logo(entry).replace(/^<li[^>]*>|<\/li>$/g, '') : `<span class="brand-wordmark">${b.name}</span>`;
};
const brandStage = (m) => (m.back
  ? `<figure class="prod-stage prod-stage--pair">${pic(m.img.name, m.img.w, m.img.h, m.img.alt)}${pic(m.back.name, m.back.w, m.back.h, m.back.alt)}<figcaption>Vorder- und Rückseite</figcaption></figure>`
  : stage(m.img));
const sheetLink = (m) => `<a class="link-arrow brand-sheet" href="${m.sheet}" target="_blank" rel="noopener">Datenblatt (PDF, Hersteller) ${icon('arrow-up-right')}</a>`;
// Rows of a model's data: `card` = in the card's list, `table` = in the comparison table. A value comes from the model, then
// the model's `common`, then the brand's `common`. p.brandsRows per page (heat pumps); default = the PV modules' rows.
// PV table (user 2026-11-19: „more compact on phones“): values that are the same on every module (glass 2 + 2 mm, 30 mm frame,
// fire class A, test load 5400 Pa) moved to one line under the table (p.brandsTableCommon); warranties as one row; size without
// the 30 mm depth. Checked against all five datasheets 2026-11-19 — „–“ = not stated by the manufacturer.
const PV_ROWS = [
  { label: 'Leistung', key: 'power', card: 1, table: 1 }, { label: 'Wirkungsgrad', key: 'eff', card: 1, table: 1 },
  { label: 'Zellen', key: 'cells', table: 1 },
  { label: 'Maße', key: 'size', card: 1 }, { label: 'Maße (L × B)', get: (m) => (m.size || '').replace(/ × 30 mm$/, ' mm'), table: 1 },
  { label: 'Gewicht', key: 'weight', card: 1, table: 1 },
  { label: 'Garantie', get: (m) => `${m.warranty[0]} Produkt · ${m.warranty[1]} Leistung`, card: 1 },
  { label: 'Garantie Produkt/​Leistung', get: (m) => `${m.warranty[0].replace(' Jahre', '')} / ${m.warranty[1]}`, table: 1 },
  { label: 'Leistung nach 30 Jahren', key: 'guaranteed', table: 1 },
  { label: 'Temperatur­koeffizient', key: 'tk', table: 1 }, { label: 'Bifazialität', key: 'bifacial', table: 1 },
  { label: 'Hagel', key: 'hail', table: 1 },
  { label: 'Glas', key: 'glass' }, { label: 'Statische Last', key: 'load' }, { label: 'Brandschutz', key: 'fire' },
];
/** A model's data rows as plain {label, value, card, table} — the same list feeds the card, the table and the WP export. */
export const brandSpecs = (p, b, m) => (p.brandsRows || PV_ROWS).map((r) => ({
  label: r.label, cardLabel: r.cardLabel || r.label, value: (r.get ? r.get(m) : m[r.key] ?? m.common?.[r.key] ?? b.common?.[r.key]) || '', card: !!r.card, table: !!r.table,
}));
const modelData = (rows) => `<dl class="brand-data">
              ${rows.filter((r) => r.card && r.value).map((r) => `<div><dt>${r.cardLabel}</dt><dd>${r.value}</dd></div>`).join('\n              ')}
            </dl>`;
const modelBody = (m, b, p) => `${keyFigure(m.figure)}
            ${modelData(brandSpecs(p, b, m))}
            ${m.sheet ? sheetLink(m) : ''}`;
// one card per brand: logo + profile, the models as small tabs (one model → no tabs), the brand's advantages below
const brandCard = (b, p) => {
  const multi = b.models.length > 1;
  const panel = (m, i) => `<div class="brand-card__panel${multi ? ' tabs__panel' : ''}"${multi ? ` role="tabpanel" id="bm-${b.id}-${i}" aria-labelledby="bt-${b.id}-${i}"${i ? ' hidden' : ''}` : ''}>
            ${brandStage(m)}
            ${modelBody(m, b, p)}
          </div>`;
  return `<li class="brand-card">
          <div class="brand-card__head">
            <p class="brand-card__logo">${brandLogo(b)}</p>
            <p class="prod-brand">${b.tech}</p>
            <h3 class="prod-name">${b.profile}</h3>
          </div>
          ${multi ? `<div class="tabs brand-card__models" data-module="tabs">
          <div class="tabs__list" role="tablist" aria-label="Modelle ${b.name}">${b.models.map((m, i) => `<button class="tabs__tab" type="button" role="tab" id="bt-${b.id}-${i}" aria-controls="bm-${b.id}-${i}" aria-selected="${i === 0}"><span class="tabs__name">${m.tab || m.name}</span><span class="tabs__meta">${m.short}</span></button>`).join('')}</div>
          ${b.models.map(panel).join('\n          ')}
          </div>` : `<div class="brand-card__models">
          <p class="brand-card__single"><span class="tabs__name">${b.models[0].name}</span><span class="tabs__meta">${b.models[0].short}</span></p>
          ${panel(b.models[0], 0)}
          </div>`}
          <ul class="specs__facts brand-card__facts">${b.facts.map((t) => `<li>${t}</li>`).join('')}</ul>
        </li>`;
};
const brandGuide = (g) => (g ? `<div class="brand-guide">
          <h3 class="products__sub">${g.title}</h3>
          <ul class="brand-guide__list">${g.items.map((it) => `<li><span class="brand-guide__when">${it.when}</span><span class="brand-guide__pick">${icon('arrow-right')}<strong>${it.pick}</strong> <span>${it.why}</span></span></li>`).join('')}</ul>
        </div>` : '');
// all models in one table — folded, scrolls inside its own box on phones (never the page)
const brandTable = (p) => {
  const cols = p.brands.flatMap((b) => b.models.map((m) => ({ b, m, rows: brandSpecs(p, b, m) })));
  const labels = cols[0].rows.filter((r) => r.table).map((r) => r.label);
  return `<details class="brand-compare">
          <summary><span>Alle Daten im Vergleich</span><span class="accordion__icon" aria-hidden="true">${icon('plus')}${icon('minus')}</span></summary>
          <div class="brand-compare__scroll" tabindex="0" role="region" aria-label="Technische Daten im Vergleich">
            <table class="brand-compare__table">
              <thead><tr><td></td>${cols.map(({ b, m }) => `<th scope="col">${b.name}<br><span>${m.name}</span></th>`).join('')}</tr></thead>
              <tbody>
                ${labels.map((l) => `<tr><th scope="row">${l}</th>${cols.map((c) => `<td>${c.rows.find((r) => r.label === l).value || '–'}</td>`).join('')}</tr>`).join('\n                ')}
              </tbody>
            </table>
          </div>
          ${p.brandsTableCommon ? `<p class="brand-compare__common">${p.brandsTableCommon}</p>` : ''}
          <p class="products__note">${p.brandsTableNote}</p>
        </details>`;
};
// a small addition below the brands (heat pumps: Fronius Ohmpilot — not a heat pump, so not a brand card)
const brandExtra = (x) => (x ? `<aside class="brand-extra" aria-label="${x.eyebrow}">
          ${stage(x.img)}
          <div class="brand-extra__body">
            <p class="brand-card__logo">${brandLogo(x)}</p>
            <p class="prod-brand">${x.eyebrow}</p>
            <h3 class="prod-name">${x.title}</h3>
            <p class="prod-text">${x.text}</p>
            <ul class="specs__facts">${x.facts.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
        </aside>` : '');
const brandsHead = (p) => (p.lineupPhoto ? `<div class="prod-head">
          <div class="section-head"><h2 id="module-title">${p.title}</h2>${p.brandsIntro.map((t) => `<p>${t}</p>`).join('')}</div>
          <figure class="prod-head__img">${pic(p.lineupPhoto.name, p.lineupPhoto.w, p.lineupPhoto.h, p.lineupPhoto.alt)}</figure>
        </div>` : productsHead(p, { intro: p.brandsIntro }));
const brandsFoot = (p) => `<div class="prod-lineup__foot"><a class="btn" href="#quiz">${p.cta}</a>${productsNote(p)}</div>`;

// E „Marken": the brands side by side as calm cards, model switch inside, then the guide + the folded table
const productsBrands = (s) => {
  const p = s.products;
  if (!p.brands) return productsLineup(s);
  return `<section class="section" id="module" aria-labelledby="module-title">
      <div class="container">
        ${brandsHead(p)}
        <ul class="brand-cards" tabindex="0" aria-labelledby="module-title">
        ${p.brands.map((b) => brandCard(b, p)).join('\n        ')}
        </ul>
        ${brandExtra(p.brandsExtra)}
        ${brandGuide(p.brandsGuide)}
        ${brandTable(p)}
        ${brandsFoot(p)}
      </div>
    </section>`;
};

// F „Marken-Tabs": one brand at a time — big product field left, profile + its models as columns right
const productsBrandTabs = (s) => {
  const p = s.products;
  if (!p.brands) return productsLineup(s);
  return `<section class="section" id="module" aria-labelledby="module-title">
      <div class="container">
        ${brandsHead(p)}
        <div class="tabs prod-tabs brand-tabs" data-module="tabs">
          <div class="tabs__list" role="tablist" aria-label="Hersteller">${p.brands.map((b, i) => `<button class="tabs__tab" type="button" role="tab" id="bf-tab-${i}" aria-controls="bf-panel-${i}" aria-selected="${i === 0}"><span class="tabs__name">${b.name}</span><span class="tabs__meta">${b.models.length > 1 ? `${b.models.length} Modelle` : '1 Modell'} · ${b.tech}</span></button>`).join('')}</div>
          ${p.brands.map((b, i) => `<div class="tabs__panel prod-tabs__panel brand-tabs__panel" role="tabpanel" id="bf-panel-${i}" aria-labelledby="bf-tab-${i}"${i ? ' hidden' : ''}>
            ${brandStage(b.models[b.models.length - 1])}
            <div class="prod-tabs__body">
              <p class="brand-card__logo">${brandLogo(b)}</p>
              <h3 class="prod-name">${b.profile}</h3>
              <ul class="specs__facts">${b.facts.map((t) => `<li>${t}</li>`).join('')}</ul>
              <ul class="brand-tabs__models">${b.models.map((m) => `<li>
                <h4 class="brand-card__model">${m.name}<span>${m.short}</span></h4>
                ${modelBody(m, b, p)}
              </li>`).join('')}</ul>
            </div>
          </div>`).join('\n          ')}
        </div>
        ${brandGuide(p.brandsGuide)}
        ${brandTable(p)}
        ${brandsFoot(p)}
      </div>
    </section>`;
};

// ---------- 3c.4 product showcase (2026-11-17, open): products large and first — owners' review round 2 ----------
// G „Bühne": one brand at a time on a full-bleed light stage, the lead model's cut-out very large.
// H „Split": one full-bleed 50/50 band per brand — in-context photo to the screen edge, brand + figures + contact beside it.
// I „Bento": the lead product as a grid of photos and figures (EKD-like), the other brands as H bands below.
// Contact on every product: Beratung (form) · Anruf · WhatsApp (owners: call, WhatsApp, form).
const scContact = (label = 'Kostenlose Beratung') => `<div class="sc-contact">
              <a class="btn" href="#quiz">${label}</a>
              <a class="sc-contact__link" href="tel:+498210000000">${icon('phone')}<span>0821 0000000</span></a>
              <a class="sc-contact__link" href="https://wa.me/491600000000" rel="noopener">${icon('whatsapp')}<span>WhatsApp</span></a>
            </div>`;
const leadOf = (b) => b.models[b.lead ?? 0];
const scSpecs = (p, b, m) => `<dl class="sc-specs">
              ${brandSpecs(p, b, m).filter((r) => r.card && r.value).slice(0, 4).map((r) => `<div><dt>${r.cardLabel}</dt><dd>${r.value}</dd></div>`).join('\n              ')}
            </dl>`;
const scModels = (b, m) => (b.models.length > 1 ? `<p class="sc-more"><span>Weitere Modelle:</span> ${b.models.filter((x) => x !== m).map((x) => `${x.name} <small>${x.short}</small>`).join(' · ')}</p>` : '');
const scFoot = (p) => `<div class="container sc-foot">
        ${brandGuide(p.brandsGuide)}
        ${p.brands ? brandTable(p) : ''}
        ${productsNote(p)}
      </div>`;
const scHead = (p) => `<div class="container">${productsHead(p, { intro: p.brandsIntro || p.showcase?.intro || p.lineupIntro || [] })}</div>`;

const productsStage = (s) => {
  const p = s.products;
  if (!p.brands) return productsBrands(s);
  return `<section class="section showcase sc-stage" id="module" aria-labelledby="module-title">
      ${scHead(p)}
      <div class="tabs" data-module="tabs">
        <div class="container"><div class="tabs__list sc-stage__brands" role="tablist" aria-label="Hersteller">${p.brands.map((b, i) => `<button class="sc-stage__brand" type="button" role="tab" id="sg-tab-${i}" aria-controls="sg-panel-${i}" aria-selected="${i === 0}">${brandLogo(b)}<span class="visually-hidden">${b.name}</span></button>`).join('')}</div></div>
        ${p.brands.map((b, i) => {
          const m = leadOf(b);
          return `<div class="tabs__panel sc-stage__panel" role="tabpanel" id="sg-panel-${i}" aria-labelledby="sg-tab-${i}"${i ? ' hidden' : ''}>
          <div class="sc-stage__field">
            <figure class="sc-stage__img${m.img.fill ? ' is-fill' : ''}">${pic(m.img.name, m.img.w, m.img.h, m.img.alt)}</figure>
            <p class="sc-stage__name" aria-hidden="true">${m.name}</p>
          </div>
          <div class="container sc-stage__body">
            <div class="sc-stage__title">
              <p class="prod-brand">${b.name} · ${b.tech}</p>
              <h3 class="sc-title">${m.name}</h3>
              <p class="sc-lede">${b.profile}</p>
              ${scModels(b, m)}
            </div>
            <div class="sc-stage__figure">${keyFigure(m.figure)}</div>
            ${scSpecs(p, b, m)}
            <div class="sc-stage__actions">
              ${scContact()}
              ${m.sheet ? sheetLink(m) : ''}
            </div>
          </div>
        </div>`;
        }).join('\n        ')}
      </div>
      ${scFoot(p)}
    </section>`;
};

const splitBand = (p, b, i) => {
  const m = leadOf(b);
  const photo = b.ambient
    ? `<figure class="sc-split__img"${b.ambient.pos ? ` style="--pos: ${b.ambient.pos}"` : ''}>${pic(b.ambient.name, b.ambient.w, b.ambient.h, b.ambient.alt)}</figure>`
    : `<figure class="sc-split__img ${m.img.fill ? 'is-fill' : 'is-cutout'}">${pic(m.img.name, m.img.w, m.img.h, m.img.alt)}</figure>`;
  return `<li class="sc-split__band${i % 2 ? ' is-flipped' : ''}">
          ${photo}
          <div class="sc-split__body">
            <p class="brand-card__logo">${brandLogo(b)}</p>
            <p class="prod-brand">${b.tech}</p>
            <h3 class="sc-title">${b.profile}</h3>
            <ul class="sc-split__models">${b.models.map((x) => `<li><span class="sc-split__model">${x.name}</span><span class="sc-split__short">${x.short}</span></li>`).join('')}</ul>
            <div class="sc-split__figure">${keyFigure(m.figure)}${b.models.length > 1 ? `<p class="sc-split__of">${m.name}</p>` : ''}</div>
            <ul class="specs__facts">${b.facts.slice(0, 3).map((t) => `<li>${t}</li>`).join('')}</ul>
            ${m.sheet ? sheetLink(m) : ''}
            ${scContact()}
          </div>
        </li>`;
};
const productsSplit = (s) => {
  const p = s.products;
  if (!p.brands) return productsBrands(s);
  return `<section class="section showcase sc-split" id="module" aria-labelledby="module-title">
      ${scHead(p)}
      <ul class="sc-split__list">
        ${p.brands.map((b, i) => splitBand(p, b, i)).join('\n        ')}
      </ul>
      ${scFoot(p)}
    </section>`;
};

// ---------- I „Bento“ (✓ user 2026-11-17) + looks: light (I) · dark (I2) · panorama (I3) · hotspots (I4) ----------
// The lead product is a setting: p.showcase.lead = one key of p.showcase.leads (later an ACF field per page). Each lead
// brings its own tiles (photos + figures from the brand data / datasheets) and optional hotspots on the hero photo.
// Kombi pages render every lead (s.kombiLeads) inside [data-lead-key]; the bar's „Hauptprodukt“ select shows one.
const tileImg = (t) => `${pic(t.img.name, t.img.w, t.img.h, t.img.alt)}`;
const hotspots = (t, id) => (t.hotspots?.length ? `<div class="sc-spots" data-module="switcher" data-start="none">
              ${t.hotspots.map((h, i) => `<button class="sc-spot" type="button" data-switch="${id}-${i}" aria-pressed="false" aria-label="${h.title}" style="--x: ${h.x}; --y: ${h.y}"><span aria-hidden="true">+</span></button>`).join('')}
              ${t.hotspots.map((h, i) => `<div class="sc-spot__card" data-panel="${id}-${i}" hidden style="--x: ${h.x}; --y: ${h.y}"><p class="sc-spot__title">${h.title}</p><p>${h.text}</p></div>`).join('')}
            </div>` : '');
const bentoTile = (t, b, m, L, { look, id }) => {
  if (t.type === 'img') {
    const hero = t.size === 'hero';
    const spots = hero && look === 'hot' ? hotspots(L, id) : '';
    // a cut-out hero sits in a box with the photo's own ratio, so hotspot positions are relative to the product at every width
    const media = hero && t.cut ? `<div class="sc-tile__stage${t.img.w > t.img.h ? ' is-wide' : ''}" style="aspect-ratio: ${t.img.w} / ${t.img.h}">${tileImg(t)}${spots}</div>` : `${tileImg(t)}${spots}`;
    return `<figure class="sc-tile sc-tile--img sc-tile--${t.size}${t.cut ? ' sc-tile--cut' : ''}${t.dark ? ' on-dark' : ''}"${t.pos ? ` style="--pos: ${t.pos}"` : ''}>${media}${t.caption ? `<figcaption>${t.caption}</figcaption>` : ''}${hero ? `<div class="sc-tile__over${L.over === 'left' ? ' is-left' : ''}${t.cut ? '' : ' is-panel'}"><p class="brand-card__logo">${brandLogo(b)}</p><h3 class="sc-title">${m.name}</h3><p class="sc-lede">${b.profile}</p></div>` : ''}</figure>`;
  }
  if (t.type === 'num') return `<div class="sc-tile sc-tile--num">${keyFigure(t)}</div>`;
  // review 2026-11-19: the first badge is the bento's one accent; any further badge is a quiet note (filled, ink title)
  if (t.type === 'badge') return `<div class="sc-tile sc-tile--badge${t.size ? ` sc-tile--${t.size}` : ''}${t.quiet ? ' is-quiet' : ''}"><p class="sc-tile__badge">${t.title}</p><p>${t.text}</p></div>`;
  return `<div class="sc-tile sc-tile--cta on-dark"><p class="sc-tile__ask">${L.ask}</p>${scContact('Beratung anfragen')}${m.sheet ? sheetLink(m) : ''}</div>`;
};
const bentoLead = (s, key, look, { split = splitBand } = {}) => {
  const p = s.products;
  const L = p.showcase.leads[key];
  const brands = p.brands || p.showcase.brands;
  const lead = brands.find((b) => b.id === L.brand);
  const m = lead.models[L.model ?? lead.lead ?? 0];
  return `<div class="sc-bento__lead"${s.kombiLeads ? ` data-lead-key="${key}"` : ''}>
      <div class="sc-bento__band${look === 'dark' ? ' on-dark' : ''}">
        <div class="container">
          <p class="eyebrow sc-bento__eyebrow">${p.showcase.eyebrow}</p>
          <div class="sc-bento__grid${look === 'pano' ? ' sc-bento__grid--pano' : ''}">
            ${L.tiles.map((t, i) => bentoTile(t.type === 'badge' && L.tiles.findIndex((x) => x.type === 'badge') !== i ? { ...t, quiet: true } : t, lead, m, L, { look, id: `hs-${key}` })).join('\n            ')}
          </div>
        </div>
      </div>
      <ul class="sc-split__list sc-bento__more">
        ${brands.filter((b) => b !== lead).map((b, i) => split(p, b, i)).join('\n        ')}
      </ul>
      </div>`;
};
const bentoLook = (look, { models = false, duel = true } = {}) => (s) => {
  const p = s.products;
  if (!p.showcase) return productsSplit(s);
  const keys = s.kombiLeads ? Object.keys(p.showcase.leads) : [p.showcase.lead];
  return `<section class="section showcase sc-bento${look === 'dark' ? ' sc-bento--dark' : ''}" id="module" aria-labelledby="module-title">
      ${scHead(p)}
      ${keys.map((k) => bentoLead(s, k, look, models ? { split: duel ? splitBandDuelOrModels : splitBandModels } : {})).join('\n      ')}
      ${scFoot(p)}
    </section>`;
};
const productsBento = bentoLook('light');

// ---------- H2 „Split + Modelle“: a brand with several models gets model tabs; photo, figure and specs follow the tab ----------
// Pure CSS + the tabs module: each panel carries its own photo, positioned into the band's photo half from 60rem on.
const splitBandModels = (p, b, i) => {
  if (b.models.length < 2) return splitBand(p, b, i);
  const panel = (m, k) => `<div class="tabs__panel sc-split__panel" role="tabpanel" id="sm-${b.id}-${k}" aria-labelledby="st-${b.id}-${k}"${k ? ' hidden' : ''}>
              <figure class="sc-split__img sc-split__img--model${b.ambient && k === (b.lead ?? 0) ? '' : ' is-cutout'}"${b.ambient && k === (b.lead ?? 0) && b.ambient.pos ? ` style="--pos: ${b.ambient.pos}"` : ''}>${b.ambient && k === (b.lead ?? 0) ? pic(b.ambient.name, b.ambient.w, b.ambient.h, b.ambient.alt) : pic(m.img.name, m.img.w, m.img.h, m.img.alt)}</figure>
              <div class="sc-split__figure">${keyFigure(m.figure)}</div>
              ${scSpecs(p, b, m)}
              ${m.sheet ? sheetLink(m) : ''}
            </div>`;
  const order = [b.lead ?? 0, ...b.models.map((_, k) => k).filter((k) => k !== (b.lead ?? 0))];
  return `<li class="sc-split__band sc-split__band--models${i % 2 ? ' is-flipped' : ''}">
          <div class="sc-split__body">
            <p class="brand-card__logo">${brandLogo(b)}</p>
            <p class="prod-brand">${b.tech}</p>
            <h3 class="sc-title">${b.profile}</h3>
            <div class="tabs sc-split__tabs" data-module="tabs">
              <div class="tabs__list sc-split__models" role="tablist" aria-label="Modelle ${b.name}">${order.map((k, j) => `<button class="sc-split__tab" type="button" role="tab" id="st-${b.id}-${k}" aria-controls="sm-${b.id}-${k}" aria-selected="${j === 0}"><span class="sc-split__model">${b.models[k].name}</span><span class="sc-split__short">${b.models[k].short}</span></button>`).join('')}</div>
              ${order.map((k) => panel(b.models[k], k)).join('\n              ')}
            </div>
            ${scContact()}
          </div>
        </li>`;
};
// „Duel“ (user 2026-11-19): a brand with b.duel compares its two models side by side — winner per row, values small,
// the claim word first. The ambient photo stays in the photo half; both datasheets below the comparison.
const splitBandDuel = (p, b, i) => {
  const d = b.duel;
  const [A, B] = b.models;
  const photo = b.ambient
    ? `<figure class="sc-split__img"${b.ambient.pos ? ` style="--pos: ${b.ambient.pos}"` : ''}>${pic(b.ambient.name, b.ambient.w, b.ambient.h, b.ambient.alt)}</figure>`
    : `<figure class="sc-split__img is-cutout">${pic(A.img.name, A.img.w, A.img.h, A.img.alt)}</figure>`;
  const head = (m, win) => `<div class="duel__model${win ? ' is-win' : ''}"><span class="duel__name">${m.name}</span><span class="duel__short">${m.short}</span></div>`;
  return `<li class="sc-split__band sc-split__band--duel${i % 2 ? ' is-flipped' : ''}">
          ${photo}
          <div class="sc-split__body">
            <p class="brand-card__logo">${brandLogo(b)}</p>
            <p class="prod-brand">${b.tech}</p>
            <h3 class="sc-title">${d.title}</h3>
            <div class="duel">
              <div class="duel__head"><span class="duel__corner" aria-hidden="true"></span>${head(A, true)}${head(B, false)}</div>
              <table class="duel__table">
                <caption class="visually-hidden">Vergleich ${A.name} und ${B.name}</caption>
                <thead class="visually-hidden"><tr><th scope="col">Merkmal</th><th scope="col">${A.name}</th><th scope="col">${B.name}</th></tr></thead>
                <tbody>
                  ${d.rows.map((r) => `<tr>
                    <th scope="row"><span class="duel__claim">${r.claim}</span><span class="duel__label">${r.label}</span></th>
                    <td class="is-win"><span class="duel__who" aria-hidden="true">${A.name}</span><span class="duel__val">${r.a}</span><span class="duel__note">${r.note}</span></td>
                    <td><span class="duel__who" aria-hidden="true">${B.name}</span><span class="duel__val">${r.b}</span></td>
                  </tr>`).join('\n                  ')}
                </tbody>
              </table>
              <p class="duel__both"><span>Beide:</span> ${d.both.join(' · ')}</p>
            </div>
            <p class="duel__summary">${d.summary}</p>
            <p class="duel__sheets">${[A, B].filter((m) => m.sheet).map((m) => `<a class="link-arrow brand-sheet" href="${m.sheet}" target="_blank" rel="noopener">Datenblatt ${m.name} ${icon('arrow-up-right')}</a>`).join('')}</p>
            ${scContact()}
          </div>
        </li>`;
};
// the page default: a duel where the brand has one, else model tabs; „tabs only“ keeps the previous version for the kombi page
const splitBandDuelOrModels = (p, b, i) => (b.duel?.show && b.models.length === 2 ? splitBandDuel(p, b, i) : splitBandModels(p, b, i));
const productsSplitModels = (s) => {
  const p = s.products;
  if (!p.brands) return productsBrands(s);
  return `<section class="section showcase sc-split" id="module" aria-labelledby="module-title">
      ${scHead(p)}
      <ul class="sc-split__list">
        ${p.brands.map((b, i) => splitBandModels(p, b, i)).join('\n        ')}
      </ul>
      ${scFoot(p)}
    </section>`;
};
// I + H2: the bento lead, the other brands with model tabs
const productsBentoModels = bentoLook('light', { models: true });
// ✓ per page (user 2026-11-17): the look + whether the other brands get model tabs come from p.showcase.look / .models
const productsShowcase = (s) => bentoLook(s.products.showcase.look || 'light', { models: !!s.products.showcase.models })(s);
// previous version (model tabs, no duel) — kept for the kombi page until the duel is approved
const productsShowcaseTabs = (s) => bentoLook(s.products.showcase.look || 'light', { models: !!s.products.showcase.models, duel: false })(s);

// ---------- City pages (task 3.10b): local proof — the dot map with the city pin + the customer from that city ----------
const local = (s) => {
  if (!s.local) return '';
  const t = T.find((x) => x.id === s.local.customer);
  const [x, y] = project(s.local.lon, s.local.lat);
  return `<section class="section section--dark" id="vor-ort" aria-labelledby="vor-ort-title">
      <div class="container split split--text-media local">
        <div class="local__text">
          <p class="eyebrow">${s.local.eyebrow}</p>
          <h2 id="vor-ort-title">${s.local.title}</h2>
          <p>${s.local.text}</p>
          <figure class="local__voice">
            <img src="${poster(t)}" width="800" height="1000" alt="${tAlt(t)}" loading="lazy" decoding="async">
            <figcaption><blockquote><p>„${t.q}“</p></blockquote><span>${t.name}, ${t.ort}</span><a class="link-arrow" href="#kunden">Video ansehen ${icon('arrow-right')}</a></figcaption>
          </figure>
        </div>
        <div class="region-map">
          <div class="region-map__stage" style="--mw:${MW};--mh:${MH};--hqx:${pct(hx, MW)};--hqy:${pct(hy, MH)}">
            ${mapSvg(`<path class="lead" d="M${hx.toFixed(1)} ${hy.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}"/><circle class="spot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12"/>`).replace('class="rg-map__dots"', 'class="region-map__dots"')}
            <span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
            <span class="region-map__hq" style="left:${pct(hx, MW)};top:${pct(hy, MH)}" role="img" aria-label="Unser Standort: Augsburg"><span class="region-map__label" aria-hidden="true">Augsburg</span></span>
            <span class="local__city" style="left:${pct(x, MW)};top:${pct(y, MH)}">${s.local.city}</span>
          </div>
        </div>
      </div>
    </section>`;
};

// ---------- Gründe: the page's own „why" items (title + one paragraph), numbered like Vorteile — optional ----------
const reasons = (s) => (s.reasons ? `<section class="section" id="gruende" aria-labelledby="gruende-title">
      <div class="container">
        <div class="section-head section-head--wide">${s.reasons.eyebrow ? `<p class="eyebrow">${s.reasons.eyebrow}</p>` : ''}<h2 id="gruende-title">${s.reasons.title}</h2>${s.reasons.intro ? `<p>${s.reasons.intro}</p>` : ''}</div>
        <ol class="benefits benefits--text${s.reasons.items.length === 3 ? ' benefits--3' : ''}">
          ${s.reasons.items.map((g, i) => `<li class="benefits__group">
            <span class="benefits__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${g.title}</h3>
            <p>${g.text}</p>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>` : '');

// ---------- Vorteile: four groups, numbered, hairline on top (no cards) ----------
const benefits = (s) => `<section class="section" id="vorteile" aria-labelledby="vorteile-title">
      <div class="container">
        <div class="section-head"><h2 id="vorteile-title">${s.benefits.title}</h2></div>
        <ol class="benefits benefits--boxed" data-module="fold">
          ${s.benefits.groups.map((g, i) => `<li class="benefits__group"><details class="benefits__fold" open>
            <summary class="benefits__head"><span class="benefits__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${g.title}</h3><span class="accordion__icon benefits__icon" aria-hidden="true">${icon('plus')}${icon('minus')}</span></summary>
            <ul class="benefits__list">${g.items.map((t) => `<li>${icon("check")}${t}</li>`).join("")}</ul>
          </details></li>`).join('\n          ')}
        </ol>
      </div>
    </section>`;

// ---------- Ausführlich (task 4.6): long explanatory text, folded — titles visible, text in the HTML for crawlers ----------
export const detailBody = (body) => body.map((b) => (typeof b === 'string' ? `<p>${b}</p>`
  : b.h ? `<h4>${b.h}</h4>` : `<ul>${b.list.map((t) => `<li>${t}</li>`).join('')}</ul>`)).join('');
const detail = (s) => (s.detail ? `<section class="section section--tint" id="ausfuehrlich" aria-labelledby="ausfuehrlich-title">
      <div class="container split split--list-aside">
        <div class="detail-text__head">
          <h2 id="ausfuehrlich-title">${s.detail.title}</h2>
          <p class="detail-text__intro">${s.detail.intro}</p>
        </div>
        <div class="accordion detail-text">
          ${s.detail.items.map((d) => `<details class="accordion__item">
            <summary><h3 class="accordion__title">${d.title}</h3><span class="accordion__icon" aria-hidden="true">${icon('plus')}${icon('minus')}</span></summary>
            <div class="accordion__body">${detailBody(d.body)}</div>
          </details>`).join('\n          ')}
        </div>
      </div>
    </section>` : '');

// ---------- Details (Notstrom): three photo-led items — manufacturer scenes, title + one paragraph ----------
const features = (s) => (s.features ? `<section class="section" id="details" aria-labelledby="details-title">
      <div class="container">
        <div class="section-head"><h2 id="details-title">${s.features.title}</h2></div>
        <ul class="feature-row">
          ${s.features.items.map((f) => `<li class="feature-row__item">
            <figure class="feature-row__img">${pic(f.img.name, f.img.w, f.img.h, f.img.alt)}</figure>
            <h3 class="prod-name">${f.title}</h3>
            <p class="prod-text">${f.text}</p>
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>` : '');

// ---------- Modelle (Notstrom): every model side by side — the table scrolls inside its own box on phones ----------
const models = (s) => (s.models ? `<section class="section" id="modelle" aria-labelledby="modelle-title">
      <div class="container">
        ${productsHead(s.models, { title: s.models.title, intro: s.models.intro, id: 'modelle-title' })}
        <div class="brand-compare brand-compare--open">
          <div class="brand-compare__scroll" tabindex="0" role="region" aria-labelledby="modelle-title">
            <table class="brand-compare__table">
              <thead><tr><td></td>${s.models.cols.map((c, i) => `<th scope="col">${c}<br><span>${s.models.rows[0][i + 1]}</span></th>`).join('')}</tr></thead>
              <tbody>
                ${s.models.rows.slice(1).map(([l, ...v]) => `<tr><th scope="row">${l}</th>${v.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('\n                ')}
              </tbody>
            </table>
          </div>
          <p class="products__note">${s.models.note}</p>
          <a class="link-arrow brand-sheet" href="${s.models.sheet}" target="_blank" rel="noopener">Datenblätter (PDF, Hersteller) ${icon('arrow-up-right')}</a>
        </div>
      </div>
    </section>` : '');

// ---------- Vergleich (Wallbox 2026-11-15): Steckdose vs. Wallbox — one bar per option, length = charging power ----------
const compare = (s) => {
  const c = s.compare;
  if (!c) return '';
  const max = Math.max(...c.rows.map((r) => r.kw));
  return `<section class="section" id="vergleich" aria-labelledby="vergleich-title">
      <div class="container">
        <div class="section-head section-head--split section-head--top">
          <div class="cmp__title"><p class="eyebrow">${c.eyebrow}</p><h2 id="vergleich-title">${c.title}</h2></div>
          <p>${c.intro}</p>
        </div>
        <div class="cmp-wrap">
        <div class="cmp__legend" aria-hidden="true"><span>Ladeleistung</span><span>${c.unit}</span></div>
        <ol class="cmp" data-reveal-stagger>
          ${c.rows.map((r) => `<li class="cmp__row${r.best ? ' cmp__row--best' : ''}" style="--w:${(r.kw / max).toFixed(3)}">
            <div class="cmp__head"><h3 class="cmp__name">${r.name}</h3><p class="cmp__note">${r.note}</p></div>
            <div class="cmp__bar" aria-hidden="true"><span></span></div>
            <p class="cmp__kw">${r.kwLabel}</p>
            <p class="cmp__time"><span class="cmp__time-label">${c.unit}:</span> <strong>${r.time}</strong></p>
          </li>`).join('\n          ')}
        </ol>
        </div>
        <p class="products__note">${c.footnote}</p>
      </div>
    </section>`;
};

// ---------- Spotlight (Wallbox 2026-11-15): one product photo + general buying criteria — no model description ----------
const spotlight = (s) => {
  const p = s.spotlight;
  if (!p) return '';
  return `<section class="section" id="auswahl" aria-labelledby="auswahl-title">
      <div class="container spot">
        <figure class="spot__media">
          <div class="prod-stage spot__stage">${pic(p.img.name, p.img.w, p.img.h, p.img.alt)}</div>
          ${p.product ? `<figcaption class="spot__product"><p class="spot__product-name">${p.product.name}</p><ul class="spot__facts">${p.product.facts.map((f) => `<li>${f}</li>`).join('')}</ul></figcaption>` : `<figcaption class="spot__caption">${p.caption}</figcaption>`}
        </figure>
        <div class="spot__body">
          <div class="section-head"><p class="eyebrow">${p.eyebrow}</p><h2 id="auswahl-title">${p.title}</h2><p>${p.intro}</p></div>
          <ol class="spot__list">
            ${p.items.map((it, i) => `<li><span class="spot__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${it.title}</h3><p>${it.text}</p></li>`).join('\n            ')}
          </ol>
          <p class="spot__brands">${p.brands}</p>
          <a class="btn" href="#quiz">${p.cta}</a>
        </div>
      </div>
    </section>`;
};

/** All sections of a service page in order; `hero` / `flow` pick the variant. */
export const serviceSections = (s, { hero = 'light', flow = 'scroll', products: prod = 'current', benefits: ben = 'current' } = {}) => ({
  hero: hero === 'photo' ? heroPhoto(s) : heroLight(s),
  compare: compare(s),
  flow: BACKUP[s.flow.theme] ? BACKUP[s.flow.theme](s) : flowSection(s, flow),
  spotlight: spotlight(s),
  reasons: reasons(s),
  features: features(s),
  local: local(s),
  ablauf: ablaufSection(s.steps),
  products: s.products?.showcase || s.products?.system || s.products?.lineup ? VARIANTS.products[prod](s) : products(s),
  models: models(s),
  benefits: VARIANTS.benefits[ben](s),
  kunden: s.kundenFirst ? kundenSection({ first: s.kundenFirst }) : HOME.kunden,
  quiz: quizSection({ pick: s.quiz, intro: s.quizIntro }),
  detail: detail(s),
  faq: faqSection({ items: s.faq, more: FAQ_PAGES.filter(([, href]) => href !== s.url) }),
});

// Notstrom wow variants: A „Straße" scrolls, B „Schalter" + C „Stoppuhr" are switched by the visitor
const BACKUP = {
  street: (s) => flowSection({ ...s, flow: { ...s.flow, theme: 'street' } }, 'scroll'),
  switch: (s) => flowSection({ ...s, flow: { ...s.flow, theme: 'switch', picksLabel: 'Situation wählen', eyebrow: 'Probieren Sie es aus', title: 'Trennen Sie das Netz – das Haus bleibt versorgt' } }, 'tabs'),
  timer: (s) => flowSection({ ...s, flow: { ...s.flow, theme: 'timer', stops: s.timerStops, picksLabel: 'Situation wählen', eyebrow: 'Im direkten Vergleich', title: 'Sekunden oder 0 Millisekunden' } }, 'tabs'),
};

const ALL_VIEWS = [VIEW2, ...Object.keys(VIEWS2).filter((v) => v !== VIEW2)];
export const VARIANTS = {
  hero: { light: (s) => heroLight(s), photo: (s) => heroPhoto(s) },
  products: { current: (s) => products(s), tabs: productsTabs, system: productsSystem, lineup: productsLineup, brands: productsBrands, brandTabs: productsBrandTabs, stage: productsStage, split: productsSplit, bento: productsBento, bentoDark: bentoLook('dark'), bentoPano: bentoLook('pano'), bentoHot: bentoLook('hot'), splitModels: productsSplitModels, bentoModels: productsBentoModels, showcase: productsShowcase, showcaseTabs: productsShowcaseTabs },
  // 3b.2: current = the shared live block; service = A „Pro Leistung“ (PV keeps its own); company = B „Unternehmen“
  benefits: { current: (s) => benefits(s), service: (s) => benefits({ ...s, benefits: s.benefitsService || s.benefits }), company: (s) => benefits({ ...s, benefits: COMPANY_BENEFITS }) },
  backup: BACKUP,
  flow: { scroll: (s) => flowSection(s, 'scroll', 'v2', ALL_VIEWS), 'scroll-alt': (s) => flowSection(s, 'scroll', 'v1'), tabs: (s) => flowSection(s, 'tabs', 'v2', ALL_VIEWS) },
};
