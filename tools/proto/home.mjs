// Final Home sections (task 3.1) — the single source for prototype/index.html AND the ✓ variants on home-kombi.html.
// Built only from system components (src/css/components) + one section file each (src/css/sections/home-*.css).
// Change a section here → `npm run proto` regenerates both pages. Copy: docs/CONTENT.md (new copy marked NEU in DESIGN.md).
import fs from 'node:fs';
import { promoUI } from './promo.mjs';
import { HOUSE2, VIEW2 } from './house2.mjs';
import { root, S, num, parts, houseX, steps, T, ytUrl, poster, alt, pad, PINS, hx, hy, MW, MH, mapSvg, pct, firstSentence, QZ_SERVICES, FAQ, FAQ_PAGES, answer } from './home-data.mjs';

const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#${name}"/></svg>`;
const pic = (name, w, h, alt) => `<picture><source srcset="/assets/images/${name}.avif" type="image/avif"><img src="/assets/images/${name}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></picture>`;
const part = (id) => `<svg class="ill-part" viewBox="0 0 200 150" aria-hidden="true">${parts[id]()}</svg>`;
const stars = `<span class="rating__stars" aria-hidden="true">${icon('star').repeat(5)}</span>`;
const TEL = '<a class="link" href="tel:+498210000000">0821 0000000</a>';
export { icon, pic, stars, TEL }; // shared with tools/proto/service.mjs

// ---------- Hero: film (V1 placeholder) + EKD-like panel overlapping it ----------
const phone = `<svg viewBox="0 0 120 120" aria-hidden="true">
  <path class="ln" d="M60 22V50M60 50 24 76M60 50 96 76M60 50v40"/>
  <path class="fl" d="M60 22V50 M60 50 24 76"/>
  <circle class="nd" cx="60" cy="18" r="9"/><circle class="sn" cx="60" cy="18" r="4"/>
  <circle class="nd" cx="60" cy="50" r="11"/><path class="ic" d="M53 53l7-7 7 7v5H53z"/>
  <circle class="nd" cx="22" cy="80" r="9"/><rect class="ic" x="18" y="75" width="8" height="10" rx="1"/>
  <circle class="nd" cx="98" cy="80" r="9"/><path class="ic" d="M95 75h5l-2 4h3l-5 7 1-5h-3z"/>
  <circle class="nd" cx="60" cy="96" r="9"/><path class="ic" d="M56 92h8v6h-8z"/>
</svg>`;

const hero = `<section class="hero" aria-labelledby="hero-title">
      <div class="hero__film on-dark">
        <!-- V1 (docs/MEDIA.md): real customer + drone footage from the old theme, silent loop. Decorative: the text carries the message. -->
        <video class="hero__media" autoplay muted loop playsinline preload="auto" poster="/assets/video/home-hero-poster.webp" aria-hidden="true" data-module="herovideo">
          <source src="/assets/video/home-hero-720.mp4" type="video/mp4" media="(max-width: 47.99rem)">
          <source src="/assets/video/home-hero.mp4" type="video/mp4">
        </video>
        <div class="container hero__content">
          <p class="eyebrow">SHK &amp; Elektrotechnik aus Augsburg</p>
          <h1 class="hero__title" id="hero-title">Ihr komplettes Energiesystem mit Solaranlage, Speicher und Wärmepumpe.</h1>
          <p class="hero__lead">Ganzheitliche Energielösungen aus einer Hand: Solaranlagen, Stromspeicher, Wärmepumpen, Klimaanlagen und Wallboxen.</p>
          <div class="hero__actions">
            <a class="btn" href="#quiz">Kostenlose Beratung</a>
          </div>
        </div>
      </div>
      <div class="container">
        <ul class="hero-panel" aria-label="Warum Nobil Solar">
          <li class="hero-tile hero-tile--komp">
            <p class="hero-tile__title">Komponenten führender Hersteller</p>
            <p>Viessmann, Bosch, BYD, Fronius u. v. m.</p>
            ${pic('products/fronius-reserva', 1200, 1200, 'Fronius Reserva Batteriespeicher')}
          </li>
          <li class="hero-tile hero-tile--kost">
            <span class="hero-tile__num"><small>bis zu </small>80<small>%</small></span>
            <p class="hero-tile__title">weniger Stromkosten</p>
            <p>Unsere Kunden sparen bis zu 80 % ihrer Stromkosten durch Eigenproduktion.</p>
          </li>
          <li class="hero-tile hero-tile--app">
            <p class="hero-tile__title">Intelligent gesteuert</p>
            <p>24/7 Monitoring</p>
            <div class="hero-phone">${phone}</div>
          </li>
          <li class="hero-tile hero-tile--trust">
            <p class="hero-tile__rating"><span class="hero-tile__big">4,9</span> ${stars}<span>Bewertung bei Google</span></p>
            <div class="hero-tile__badges">${pic('trust/hwk-schwaben', 420, 197, 'Handwerkskammer für Schwaben')}${pic('trust/swisswatt-gold-partner', 436, 141, 'SwissWatt One AG Gold Partner')}</div>
          </li>
          <li class="hero-tile hero-tile--hand">
            <p class="hero-tile__big">Alles aus einer Hand.</p>
            <p>Beratung, Planung, Installation und Wartung – alles von uns. Ihr Angebot erhalten Sie innerhalb von 1–2 Werktagen.</p>
            <a class="link-arrow" href="#quiz">Systemberechnung starten ${icon('arrow-right')}</a>
          </li>
        </ul>
      </div>
    </section>`;

// ---------- Leistungen: Haus-Explorer (the house is the menu) ----------
const house = houseX
  .replace('class="house"', 'class="ill-house"')
  .replace(/aria-label="[^"]*"/, 'aria-label="Illustration: Einfamilienhaus mit Solaranlage, Speicher, Wärmepumpe, Klimaanlage und Wallbox"')
  .replaceAll('class="detail"', 'class="dt"');

// mod: 'card' (✓ user 2026-10-07: the service detail on a quiet surface card) · '' (open on white) · 'field' (house + detail on one surface field)
// photos: the service-page hero photo (S1–S6) on top of each detail card (variant „Haus · Foto", 2026-10-13)
const PHOTO = { pv: ['pv-haus', 1429, '72%'], wp: ['waermepumpe', 1429, '56%'], kl: ['klimaanlage', 1429, '70%'], wb: ['wallbox', 1445, '66%'], sp: ['speicher', 1429, '64%'], ems: ['energiemanagement', 1696, '60%'] };
const photo = (s) => {
  const [img, h, pos] = PHOTO[s.id];
  return `<picture class="explorer__photo"><source srcset="/assets/images/services/${img}-1280.avif" type="image/avif"><img src="/assets/images/services/${img}-1280.webp" width="1280" height="${Math.round((h * 1280) / 2560)}" alt="" loading="lazy" decoding="async" style="--pos: ${pos}"></picture>`;
};
// house: 'x' = first isometric house (✓ until now) · 'svg2' = light twin of the 3D house (house2.mjs, as on the PV page)
// · '3d' = svg2 as poster + the Three.js house (module house3d, wide screens only). Hotspots sit on the same parts as the
// numbered markers of the PV page; Klimaanlage = the room behind the window right of the door (anchor 'ac'),
// Energiemanagement = above the inverter (anchor 'ems').
const H2 = HOUSE2[VIEW2];
const SPOT2 = { pv: 'pv', wp: 'hp', sp: 'battery', wb: 'wallbox', ems: 'inverter' };
// the PV stage keeps the 3D canvas aspect (extra sky on top); here the sky is cut so the house fills the scene
const CUT = 0.38;
const svg2 = H2.svg([]).replace(/viewBox="([^"]+)"/, (_, vb) => {
  const [x, y, w, h] = vb.split(' ').map(Number);
  return `viewBox="${x} ${+(y + h * CUT).toFixed(1)} ${w} ${+(h * (1 - CUT)).toFixed(1)}"`;
});
// pins in % of the full PV frame (5 : 4, = the 3D canvas) — the pin layer covers that frame, see explorer.css
const spot2 = (id) => {
  const pos = id === 'kl' ? H2.at((1.82 + 4.8) * 12.5, 8.6 * 12.5, 1.65 * 12.5) : H2.markers.find(([m]) => m === SPOT2[id])[1];
  const [, l, t] = pos.match(/left:([\d.-]+)%;top:([\d.-]+)%/);
  return `--px:${l};--py:${t}`;
};
// „Linien" (user 2026-10-14: the pins hid the parts they point at): the „+" sits in free space beside the house, a hairline
// and a small sun dot mark the part. Offsets in % of the stage width (same in SVG and 3D)
const OUT = { pv: [-10, -7], kl: [-4, 14], ems: [30, -19], wb: [22, -10], wp: [12, 13], sp: [-1, 13] };
const leistungenVariant = (mod = '', key = '', photos = false, look = 'x', lines = false) => `<section class="section"${key ? '' : ' id="leistungen"'} aria-labelledby="leistungen-title${key}">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Leistungen</p>
          <h2 id="leistungen-title${key}">Nobil Solar Lösungen</h2>
        </div>
        <div class="explorer${mod ? ` explorer--${mod}` : ''}${photos ? ' explorer--photo' : ''}${lines ? ' explorer--lines' : ''}" data-module="switcher">
          <figure class="explorer__scene${look === 'x' ? '' : ' explorer__scene--h2'}">
            ${look === '3d' ? '<div class="explorer__3d" data-module="house3d" data-min-width="60rem" aria-hidden="true"><canvas></canvas></div>\n            ' : ''}${look === 'x' ? house : svg2.replace('aria-hidden="true"', 'role="img" aria-label="Illustration: Einfamilienhaus mit Solaranlage, Speicher, Wärmepumpe, Klimaanlage und Wallbox"')}
            ${look === 'x' ? '' : '<div class="explorer__pins">'}${S.map((s) => `<button class="explorer__spot icon-btn icon-btn--accent" type="button" data-switch="${s.id}"${look === 'x' ? ` style="--hx:${s.hx}%;--hy:${s.hy}%"` : ` data-label="${{ kl: 'ac', ems: 'ems' }[s.id] || SPOT2[s.id]}" style="${spot2(s.id)}${lines ? `;--ox:${OUT[s.id][0]};--oy:${OUT[s.id][1]}` : ''}"`} aria-label="${s.name} anzeigen">${lines ? '<span class="explorer__lead" aria-hidden="true"></span>' : ''}${icon('plus')}</button>`).join('\n            ')}${look === 'x' ? '' : '</div>'}
          </figure>
          <div class="explorer__side" data-swipe>
            ${S.map((s, i) => `<div class="explorer__detail" data-panel="${s.id}">
              ${photos ? photo(s) : ''}<span class="explorer__meta">${pad(i + 1)} / ${pad(S.length)}<span class="explorer__dots" aria-hidden="true">${S.map((_, j) => `<i${j === i ? ' class="is-on"' : ''}></i>`).join('')}</span></span>
              <h3>${s.name}</h3>
              ${s.num ? `<span class="explorer__num">${num(s)}</span>` : ''}<span class="explorer__kpi">${s.label}</span>
              <p>${s.desc}</p>
              <a class="link-plus" href="${s.href}">Mehr zu ${s.name}<span class="icon-btn icon-btn--accent icon-btn--s">${icon('plus')}</span></a>
            </div>`).join('\n            ')}
            <div class="explorer__stepper">
              <button class="icon-btn" type="button" data-step="-1" aria-label="Vorherige Leistung">${icon('arrow-left')}</button>
              <button class="icon-btn" type="button" data-step="1" aria-label="Nächste Leistung">${icon('arrow-right')}</button>
            </div>
          </div>
        </div>
      </div>
    </section>`;
const leistungen = leistungenVariant('card', '', true, '3d', true); // ✓ „Neues Haus · 3D" + photo card + callout lines (user 2026-10-14)
/** Explorer alternatives for the home-kombi bar (user 2026-10-07: more contrast for the six services). */
export const LEISTUNGEN_ALT = { open: leistungenVariant('', '-open'), field: leistungenVariant('field', '-field'), card: leistungenVariant('card', '-card'), svg2: leistungenVariant('card', '-svg2', true, 'svg2'), photo: leistungenVariant('card', '-photo', true), pins3d: leistungenVariant('card', '-pins3d', true, '3d') };

// ---------- So arbeiten wir: „Der erste Schritt" — step 1 starts the quiz ----------
// typical durations per step (owner answers 2026-10-25, orientation values)
export const TIMES = 'Richtwerte: Beratung 1 Tag · Vor-Ort-Termin 1–3 Tage · Angebot 1–2 Tage · Montage 1–3 Tage · Inbetriebnahme 1–5 Tage. Der genaue Zeitplan richtet sich nach Ihrem Projekt.';
// Shared with the service pages (tools/proto/service.mjs): `first.action` replaces the service picks with one link.
const picks = (href) => `<ul class="steps__picks" aria-label="Systemberechnung starten mit">
              ${QZ_SERVICES.filter((o) => o.v !== 'management').map((o) => `<li><a href="${href}" data-quiz-pick="${o.v}">${o.name}${icon('arrow-right')}</a></li>`).join('')}
            </ul>`;
export const ablaufSection = ({
  eyebrow = 'So arbeiten wir',
  title = 'In 3 einfachen Schritten zu Ihrer Solaranlage',
  first = { title: 'Was interessiert Sie?', text: steps[0].text, tag: steps[0].tag },
  next = steps.slice(1),
  note = TIMES,
  quiz = '#quiz', // page without the inline quiz (Über uns): '/quiz/'
} = {}) => `<section class="section" id="ablauf" aria-labelledby="ablauf-title">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">${eyebrow}</p>
          <h2 id="ablauf-title">${title}</h2>
        </div>
        <div class="steps">
          <div class="steps__first">
            <span class="steps__num" aria-hidden="true">01</span>
            <h3>${first.title}</h3>
            <p>${first.text}${first.tag ? ` <strong>${first.tag}.</strong>` : ''}</p>
            ${first.action ? `<a class="btn" href="${quiz}">${first.action}</a>` : picks(quiz)}
          </div>
          <ol class="steps__next" start="2">
            ${next.map((s, i) => `<li><span class="steps__n" aria-hidden="true">${pad(i + 2)}</span><div>${s.tag ? `<span class="steps__tag">${s.tag}</span>` : ''}<h3>${s.title}</h3><p>${s.text}</p></div></li>`).join('\n            ')}
          </ol>
        </div>${note ? `\n        <p class="steps__note">${note}</p>` : ''}
      </div>
    </section>`;
const ablauf = ablaufSection();

// ---------- Kundenstimmen: „Kundenstory" — one customer at a time (EKD), plays on by itself (5 s, no pause button — user 2026-10-25) ----------
// `first`: the customer shown first (city pages: the customer from that city — local proof)
export const kundenSection = ({ first = '' } = {}) => {
  const list = first ? [...T.filter((t) => t.id === first), ...T.filter((t) => t.id !== first)] : T;
  return `<section class="section" id="kunden" aria-labelledby="kunden-title" data-module="ytfacade">
      <div class="container story" data-module="switcher" data-autoplay="5000" data-swipe>
        <div class="section-head section-head--split">
          <h2 id="kunden-title">Das sagen unsere Kunden</h2>
          <p class="rating story__rating">${stars}<b>4,9</b> Bewertung bei Google</p>
        </div>
        ${list.map((t, i) => `<article class="story__slide" data-panel="${t.id}" aria-label="Kundenstimme ${i + 1} von ${list.length}">
          <div class="story__media video" style="--ratio: 4 / 5">
            <a href="${ytUrl(t)}" data-yt="${t.yt}" data-ratio="${t.wide ? '16:9' : '9:16'}" data-title="Kundenvideo: ${t.name}, ${t.ort}">
              <img src="${poster(t)}" width="800" height="1000" alt="${alt(t)}" loading="lazy" decoding="async">
              <span class="video__play"><span class="icon-btn icon-btn--accent">${icon('play')}</span>Video ansehen<span class="visually-hidden">: ${t.name}, ${t.ort}</span></span>
            </a>
          </div>
          <div class="story__text">
            <span class="story__count" aria-hidden="true">${pad(i + 1)} <span>/ ${pad(list.length)}</span></span>
            <blockquote class="story__quote${t.q.length > 150 ? ' story__quote--long' : ''}"><p>„${t.q}“</p>
              <footer><strong>${t.name}</strong><span>${t.ort}</span></footer></blockquote>
          </div>
        </article>`).join('\n        ')}
        <div class="story__nav">
          <ul class="story__tabs" aria-label="Kundenstimme wählen">
            ${list.map((t) => `<li><button type="button" data-switch="${t.id}"><span class="story__name">${t.name}</span><span class="story__ort">${t.ort}</span></button></li>`).join('\n            ')}
          </ul>
          <div class="story__arrows"><button class="icon-btn" type="button" data-step="-1" aria-label="Vorherige Kundenstimme">${icon('arrow-left')}</button><button class="icon-btn" type="button" data-step="1" aria-label="Nächste Kundenstimme">${icon('arrow-right')}</button></div>
        </div>
        <div class="story__foot">
          <a class="link-plus" href="/projects/">Mehr Kundenstimmen<span class="icon-btn icon-btn--accent icon-btn--s">${icon('plus')}</span></a>
          <p class="video__note">Beim Abspielen wird das Video von YouTube geladen. <a class="link" href="/datenschutzerklarung/">Datenschutz</a></p>
        </div>
      </div>
    </section>`;
};
const kunden = kundenSection();

// ---------- Region (the one dark band): dot map, Augsburg = the sun — the page's wow (dots radiate on scroll) ----------
// Region paragraph opening („Von Augsburg aus …“) = NEU – bitte prüfen (AUDIT 6.6: it repeated the heading).
const leaders = PINS.filter((p) => p.dx || p.dy).map((p) => `
            <path class="lead" d="M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${(p.x + p.dx).toFixed(1)} ${(p.y + p.dy).toFixed(1)}"/><circle class="spot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5"/>`).join('');

const region = `<section class="section section--dark" id="region" aria-labelledby="region-title">
      <div class="container split split--text-media region" data-module="switcher">
        <div class="region__text">
          <h2 id="region-title">Wir sind in Bayern und Baden-Württemberg tätig.</h2>
          <p>Von Augsburg aus stehen wir unseren Kunden in beiden Bundesländern zur Seite – mit fachlicher Kompetenz, hochwertigen Dienstleistungen und zuverlässigem Service. Qualität, Termintreue und Kundenzufriedenheit stehen für uns an erster Stelle.</p>
          <ul class="link-rows region__links" aria-label="Regionale Seiten">
            <li><a class="link-row" href="/photovoltaik/"><span class="link-row__title">Photovoltaik Augsburg</span>${icon('arrow-right')}</a></li>
            <li><a class="link-row" href="/warmepumpen/"><span class="link-row__title">Wärmepumpen Augsburg</span>${icon('arrow-right')}</a></li>
            <li><a class="link-row" href="/photovoltaik-munchen/"><span class="link-row__title">Photovoltaik München</span>${icon('arrow-right')}</a></li>
            <li><a class="link-row" href="/muenchen-waermepumpen/"><span class="link-row__title">Wärmepumpen München</span>${icon('arrow-right')}</a></li>
          </ul>
          <div class="region__cta"><a class="btn" href="/kontakt/">Kontakt aufnehmen</a>${TEL}</div>
        </div>

        <div class="region-map">
          <div class="region-map__stage" style="--mw:${MW};--mh:${MH};--hqx:${pct(hx, MW)};--hqy:${pct(hy, MH)}">
            ${mapSvg(leaders).replace('class="rg-map__dots"', 'class="region-map__dots"')}
            <span class="region-map__state" style="left:20%;top:90%" aria-hidden="true">Baden-Württemberg</span>
            <span class="region-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
            <button class="region-map__hq" type="button" data-switch="hq" style="left:${pct(hx, MW)};top:${pct(hy, MH)}"><span class="region-map__label">Augsburg</span><span class="visually-hidden"> – unser Standort</span></button>
            ${PINS.map((p) => `<button class="region-map__pin icon-btn icon-btn--accent icon-btn--s" type="button" data-switch="${p.t}" style="left:${pct(p.x + p.dx, MW)};top:${pct(p.y + p.dy, MH)}" aria-label="Kunde in ${p.ort}">${icon('plus')}</button>`).join('\n            ')}
          </div>

          <div class="region-card" data-panel="hq">
            <span class="region-card__meta">Unser Standort</span>
            <h3>Nobil Solar&nbsp;· Augsburg</h3>
            <p>Musterstraße 1, 86150 Augsburg<br>Mo–Sa 07:30–18:00 Uhr</p>
            <a class="link-arrow" href="https://www.google.com/maps?cid=12254030924260489771" rel="noopener">Route planen ${icon('arrow-right')}</a>
          </div>
          ${PINS.map((p) => `<div class="region-card" data-panel="${p.t}">
            <img src="${poster(p)}" width="800" height="1000" alt="${alt(p)}" loading="lazy" decoding="async">
            <span class="region-card__meta">Kunde in ${p.ort}</span>
            <p class="region-card__quote">„${firstSentence(p.q)}“</p>
            <p class="region-card__name">${p.name}</p>
            <a class="link-arrow" href="#kunden">Kundenstimme ansehen ${icon('arrow-right')}</a>
          </div>`).join('\n          ')}
        </div>
      </div>
    </section>`;

// ---------- Zahlen A „Sockel" (previous ✓, kept as the alternative on home-kombi): key figures standing on plinths ----------
export const zahlenSockel = `<section class="section" id="zahlen-sockel">
      <div class="container">
        <dl class="plinths">
          <div><dt>Garantie – je nach Produkt und Hersteller</dt><dd>10–25<span>J.</span></dd><div class="plinths__slab" style="--h:4rem" aria-hidden="true"></div></div>
          <div><dt>bis zu 80 % weniger Stromkosten</dt><dd>80<span>%</span></dd><div class="plinths__slab" style="--h:6.5rem" aria-hidden="true"></div></div>
          <div><dt>Kompetente Fachberater</dt><dd>15<span>+</span></dd><div class="plinths__slab" style="--h:9rem" aria-hidden="true"></div></div>
        </dl>
      </div>
    </section>`;

// ---------- Zahlen B „Sichtbar" (✓ user 2026-10-25): every figure gets a small drawing that explains it —
// the warranty span on a 0–25 years axis, 80 % as a filled line, 15+ as fifteen dots (one per Fachberater) ----------
const dots = Array.from({ length: 15 }, (_, i) => `<i style="--i:${i}"></i>`).join('');
const zahlen = `<section class="section" id="zahlen">
      <div class="container">
        <dl class="figures">
          <div class="figure">
            <dt>Garantie – je nach Produkt und Hersteller</dt>
            <dd class="figure__num">10–25<span> Jahre</span></dd>
            <dd class="figure__viz figure__viz--span" aria-hidden="true"><span class="figure__track"><b style="--from: 0.4"></b></span><span class="figure__ticks"><span style="--at: 0">0</span><span style="--at: 0.4">10</span><span style="--at: 1">25 J.</span></span></dd>
          </div>
          <div class="figure">
            <dt>bis zu 80 % weniger Stromkosten</dt>
            <dd class="figure__num"><small>bis zu </small>80<span> %</span></dd>
            <dd class="figure__viz figure__viz--bar" aria-hidden="true"><span class="figure__track"><b style="--to: 0.8"></b></span><span class="figure__ticks"><span style="--at: 0">0 %</span><span style="--at: 1">100 %</span></span></dd>
          </div>
          <div class="figure">
            <dt>Kompetente Fachberater</dt>
            <dd class="figure__num">15<span>+</span></dd>
            <dd class="figure__viz figure__viz--dots" aria-hidden="true">${dots}</dd>
          </div>
        </dl>
      </div>
    </section>`;

// ---------- Quiz in the page flow: steps 1–3 here, step 4 + contact on /quiz/ (3.7). Module quiz ----------
const box = `<span class="check__box">${icon('check')}</span>`;
const choices = (name, options) => `<div class="choices">${options.map((o) => `<label class="choice"><input type="radio" name="${name}" value="${o}"><span>${o}</span></label>`).join('')}</div>`;
const group = (legend, inner) => `<fieldset class="field"><legend>${legend}</legend>${inner}</fieldset>`;
const check = (name, value, text) => `<label class="check"><input type="checkbox" name="${name}" value="${value}">${box}<span>${text}</span></label>`;
const actions = (step, last = false) => `<div class="quiz__actions">
              ${step > 1 ? '<button class="quiz__back" type="button" data-quiz-back>← Zurück</button>' : '<span></span>'}
              <button class="btn" type="${last ? 'submit' : 'button'}" data-quiz-next>${last ? 'Weiter zu Schritt 4' : 'Weiter'}</button>
            </div>`;
const error = (text) => `<p class="field__error" data-quiz-error="${text}" aria-live="polite"></p>`;
export const QUIZ_UI = { box, choices, group, check, actions, error }; // shared with tools/proto/quiz.mjs (steps 4–5)

// step-1 tiles (product names break only at the soft hyphen: „Energie-management“ on phones): `studio` = the real product
// photos (✓ user 2026-10-25) · `parts` = the isometric illustrations (kept as the alternative on the kombi pages)
const partTile = (o, pick) => `<label class="tile"><input type="checkbox" name="interest" value="${o.v}"${o.v === pick ? ' checked' : ''}><span class="tile__img">${part(o.part)}</span>${o.name}${box}</label>`;
// model name under the photo only in the „studio-model“ variant (user 2026-11-19: removed — step 1 picks a service, not a model)
const productTile = (o, pick, named = false) => `<label class="tile tile--product"><input type="checkbox" name="interest" value="${o.v}"${o.v === pick ? ' checked' : ''}><span class="tile__stage" style="--fit: ${o.product.fit}" aria-hidden="true"><span class="tile__floor"></span>${pic(o.product.img, o.product.w, o.product.h, '')}</span><span class="tile__name">${o.name.replace('management', '&shy;management')}</span>${named ? `<span class="tile__model">${o.product.model}</span>` : ''}${box}</label>`;

// Steps 1–3 of the quiz — on Home / service pages (inline, step 3 hands over to /quiz/) and on /quiz/ (page: + Dachfoto)
// `k` suffixes the ids when a second quiz sits on the same page (kombi pages)
export const quizSteps = ({ pick = '', page = false, tiles = 'studio', k = '' } = {}) => {
  const html = `<fieldset class="quiz__step" data-quiz-step="1">
            <legend class="quiz__q" tabindex="-1">Was interessiert Sie?</legend>
            <p class="field__hint">Sie können mehrere Punkte auswählen.</p>
            <div class="tiles${tiles.startsWith('studio') ? ' tiles--studio' : ''}">
              ${QZ_SERVICES.map((o) => (tiles.startsWith('studio') ? productTile(o, pick, tiles === 'studio-model') : partTile(o, pick))).join('\n              ')}
            </div>
            ${check('interest', 'unsure', 'Ich bin mir nicht sicher')}
            ${error('Bitte wählen Sie mindestens einen Punkt.')}
            ${actions(1)}
          </fieldset>

          <fieldset class="quiz__step" data-quiz-step="2">
            <legend class="quiz__q" tabindex="-1">Ihr Objekt</legend>
            <div class="field"><label class="field__label" for="qz-plz">PLZ / Ort *</label><input class="input quiz__short" id="qz-plz" type="text" name="plz" placeholder="z. B. 86150 Augsburg" autocomplete="postal-code" required></div>
            ${group('Objekttyp', choices('objekt', ['Einfamilienhaus', 'Doppelhaus', 'Reihenhaus', 'Wohnung', 'Gewerbeobjekt']))}
            ${group('Sind Sie Eigentümer?', choices('owner', ['Ja', 'Nein']))}
            ${error('Bitte geben Sie Ihre PLZ oder Ihren Ort an.')}
            ${actions(2)}
          </fieldset>

          <fieldset class="quiz__step" data-quiz-step="3">
            <legend class="quiz__q" tabindex="-1">Dach &amp; Energie</legend>
            ${group('Dachform', choices('dach', ['Schrägdach', 'Flachdach', 'Sonstiges']))}
            ${group('Ausrichtung', choices('ausrichtung', ['Süd', 'Ost', 'West', 'kombiniert', 'Ich bin mir nicht sicher']))}
            ${group('Verschattung', choices('schatten', ['keine', 'gering', 'stark']))}
            <div class="quiz__row">
              <div class="field"><label class="field__label" for="qz-kwh">Jährlicher Stromverbrauch, kWh *</label><input class="input quiz__short" id="qz-kwh" type="number" name="kwh" placeholder="z. B. 4500" inputmode="numeric" min="0"></div>
              ${check('kwh_unsure', '1', 'Ich bin mir nicht sicher')}
            </div>
            ${group('Stromtarif', choices('tarif', ['Standard', 'Tag-Nacht', 'dynamisch', 'Ich bin mir nicht sicher']))}
            ${error('Bitte geben Sie Ihren Stromverbrauch an – oder wählen Sie „Ich bin mir nicht sicher“.')}
            ${page ? `<div class="field"><label class="field__label" for="qz-foto">Dachfoto <span class="field__optional">(optional)</span></label><input class="input input--file" id="qz-foto" type="file" name="dachfoto" accept="image/*"></div>
            <p class="field__hint quiz__tip">Fotos und eine aktuelle Stromrechnung verbessern die Genauigkeit der Berechnung.</p>
            ` : ''}${actions(3, !page)}
          </fieldset>`;
  return k ? html.replace(/(id|for)="qz-([a-z]+)"/g, `$1="qz-$2${k}"`) : html;
};

// `pick` pre-ticks one service in step 1 (service pages); `intro` replaces the paragraph under the title.
export const quizSection = ({ pick = '', tiles = 'studio', k = '', intro = 'Beantworten Sie 5 kurze Fragen – wir erstellen für Sie eine individuelle Ersparnisberechnung und eine passende Systemkonfiguration.' } = {}) => `<section class="section" id="quiz${k}" aria-labelledby="quiz-title${k}">
      <div class="container split split--text-media quiz">
        <div class="quiz__intro">
          <h2 id="quiz-title${k}">Wir starten Ihre persönliche Systemberechnung</h2>
          <p>${intro}</p>
          <ul class="quiz__facts"><li>Kostenlose Beratung</li><li>Angebot innerhalb von 1–2 Werktagen</li></ul>
          <p class="quiz__call">Lieber persönlich? ${TEL}<br>Mo–Sa, 07:30–18:00 Uhr</p>
        </div>

        <form class="quiz__form" action="/quiz/" method="post" data-module="quiz" novalidate>
          <div class="quiz__progress" aria-hidden="true"><span>Schritt <b data-quiz-num>1</b> von 5</span><span class="quiz__bar"><i></i></span></div>

          ${quizSteps({ pick, tiles, k })}
        </form>
      </div>
    </section>`;
const quiz = quizSection();

// ---------- Kontakt form (CF7 in 4.5): Name, Telefon, E-Mail (+ optional message on /kontakt/), consent ----------
export const contactForm = ({ message = false } = {}) => `<!-- [[TODO: 4.5 — Contact Form 7 (action, nonce, spam protection)]] -->
          <form class="form" action="/vielen-dank/" method="post">
            <div class="field"><label class="field__label" for="kf-name">Vollständiger Name *</label><input class="input" id="kf-name" type="text" name="name" autocomplete="name" required></div>
            <div class="field"><label class="field__label" for="kf-tel">Telefonnummer *</label><input class="input" id="kf-tel" type="tel" name="tel" autocomplete="tel" placeholder="+49…" required></div>
            <div class="field"><label class="field__label" for="kf-mail">E-Mail <span class="field__optional">(optional)</span></label><input class="input" id="kf-mail" type="email" name="email" autocomplete="email"></div>${message ? `
            <div class="field"><label class="field__label" for="kf-msg">Ihre Nachricht <span class="field__optional">(optional)</span></label><textarea class="textarea" id="kf-msg" name="nachricht" rows="4"></textarea><p class="field__hint">Z. B. Dachfläche, Verbrauch oder Wunschtermin.</p></div>` : ''}
            <label class="check"><input type="checkbox" name="consent" required>${box}<span>Ich stimme der Verarbeitung meiner Daten gemäß <a href="/datenschutzerklarung/">Datenschutzerklärung</a> zu. *</span></label>
            <button class="btn contact-panel__submit" type="submit">Anfrage senden</button>
            <p class="field__hint">Wir werden uns in Kürze mit Ihnen in Verbindung setzen.</p>
          </form>`;

// ---------- Kontakt panel: shared by FAQ & Kontakt (Home, service pages) and the closing section of Über uns ----------
export const contactPanel = ({ title = 'Ihre Frage ist nicht dabei?', text = 'Schreiben Sie uns – wir melden uns schnell bei Ihnen. Gemeinsam finden wir die passende Lösung.' } = {}) => `<aside class="contact-panel" id="kontakt" aria-labelledby="kontakt-title">
          <h3 id="kontakt-title">${title}</h3>
          <p>${text}</p>
          <ul class="contact-panel__ways">
            <li><a href="tel:+498210000000"><span>Telefon</span>0821 0000000</a></li>
            <li><a href="https://wa.me/491600000000" rel="noopener"><span>WhatsApp</span>0160 0000000</a></li>
            <li><a href="mailto:info@example.com"><span>E-Mail</span>info@example.com</a></li>
          </ul>
          <p class="contact-panel__hours">Mo–Sa, 07:30–18:00 Uhr</p>
          ${contactForm()}
        </aside>`;

// ---------- Anfrage (closing of Projekte, Projekt, Über uns, Ratgeber) — ✓ user 2026-11-19 B „Kontakt links“: the contact ways
// large and tappable under the text, the card right holds only the form (title = the page's former panel title).
// `extra` = page-specific line under the ways (address with hours → hours line dropped; „Mehr zu …“ link). Theme: request.php.
const WAYS = [['Telefon', '0821 0000000', 'tel:+498210000000', 'phone'], ['WhatsApp', '0160 0000000', 'https://wa.me/491600000000', 'whatsapp'], ['E-Mail', 'info@example.com', 'mailto:info@example.com', 'mail']];
export const requestWays = (cls = 'closing__ways') => `<ul class="${cls}">
            ${WAYS.map(([l, v, h, i]) => `<li><a href="${h}"${h.startsWith('http') ? ' rel="noopener"' : ''}>${icon(i)}<span><small>${l}</small>${v}</span></a></li>`).join('\n            ')}
          </ul>`;
export const requestBlock = ({ title, text, cardTitle = 'Kostenlose Beratung', extra = '', hours = true, dark = false } = {}) => `<section class="section section--end closing${dark ? ' closing--dark section--dark' : ''}" id="anfrage" aria-labelledby="anfrage-title">
      <div class="container closing__grid">
        <div class="closing__intro">
          <h2 id="anfrage-title">${title}</h2>
          <p>${text}</p>
          ${requestWays()}${hours ? '\n          <p class="closing__hours">Mo–Sa, 07:30–18:00 Uhr</p>' : ''}${extra ? `\n          ${extra}` : ''}
        </div>
        <div class="closing__card contact-panel" id="kontakt" aria-labelledby="kontakt-title">
          <h3 id="kontakt-title" class="closing__card-title">${cardTitle}</h3>
          ${contactForm()}
        </div>
      </div>
    </section>`;

// ---------- FAQ & Kontakt: questions left, „not found? talk to us" right (EKD) ----------
// Service pages pass their own questions and drop their own page from the „Weitere Fragen" links.
export const faqSection = ({ items = FAQ, more = FAQ_PAGES, panel = true } = {}) => `<section class="section${panel ? ' section--end' : ''}" id="faq" aria-labelledby="faq-title">
      <div class="container${panel ? ' split split--list-aside' : ''}">
        <div${panel ? '' : ' class="offer-faq"'}>
          <h2 class="faq__title" id="faq-title">Häufig gestellte Fragen</h2>
          <div class="accordion">
            ${items.map((f) => `<details class="accordion__item" name="faq">
              <summary>${f.q}<span class="accordion__icon">${icon('plus')}${icon('minus')}</span></summary>
              <div class="accordion__body">${answer(f.a)}</div>
            </details>`).join('\n            ')}
          </div>
          <p class="faq__more">Weitere Fragen und Antworten: ${more.map(([n, h]) => `<a class="link" href="${h}">${n}</a>`).join(' · ')}</p>
        </div>${panel ? `

        ${contactPanel()}` : ''}
      </div>
    </section>`;
const faq = faqSection();

/** The ✓ variant of every Home section, in page order (ids = home-kombi slots). */
export const HOME = { hero, leistungen, ablauf, kunden, region, zahlen, quiz, faq };

// ---------- Site chrome: taken from prototype/header.html (task 2.3) so header + footer have one source too ----------
const chromeSrc = fs.readFileSync(`${root}/prototype/header.html`, 'utf8');
const cut = (re) => chromeSrc.match(re)[0];
export const siteTop = cut(/<a class="skip-link"[\s\S]*?<\/dialog>/);
export const siteFooter = cut(/<footer class="site-footer"[\s\S]*?<\/footer>/);
// dark footer = chosen (user 2026-10-07); the light one stays switchable on home-kombi.html
export const siteFooterDark = siteFooter.replace('class="site-footer"', 'class="site-footer on-dark"');

// ---------- Consent (task 5.3, NEU – bitte prüfen; legal check by the owner's lawyer): own banner, no third-party CMP.
// No analytics/marketing at launch (user 2026-10-26) → one optional category: Spamschutz (Google reCAPTCHA in the forms).
// 2026-12-04: „Marketing – Google Ads“ exists only in WordPress, when an Ads ID is set (template-parts/consent.php, docs/ADS.md);
// the prototype mirrors the live banner without it. YouTube stays click-to-load (the click is the consent, note under every video). Module consent; footer „Cookie-Einstellungen".
export const consentUI = `<section class="consent" id="consent" aria-labelledby="consent-title" data-module="consent" hidden>
    <h2 class="consent__title" id="consent-title">Ihre Privatsphäre</h2>
    <p class="consent__text">Mit Ihrer Zustimmung nutzen wir Google Analytics, um zu verstehen, wie unsere Website genutzt wird, und Google reCAPTCHA als Spamschutz für unsere Formulare. Werbe-Cookies setzen wir nicht ein. Ihre Auswahl können Sie jederzeit unter „Cookie-Einstellungen“ ändern. Mehr in der <a href="/datenschutzerklarung/">Datenschutzerklärung</a>.</p>
    <div class="consent__actions">
      <button class="btn" type="button" data-consent="all">Alle akzeptieren</button>
      <button class="btn btn--secondary" type="button" data-consent="necessary">Nur notwendige</button>
      <button class="consent__more" type="button" data-consent-open>Einstellungen</button>
    </div>
  </section>
  <script>/* show the banner with the first paint (else it waits for the consent module and becomes a late LCP on phones); same check as readConsent() */(function(){try{var c=JSON.parse(localStorage.getItem('nobil-consent')),a=document.getElementById('consent').hasAttribute('data-ads');if(c&&c.v===2&&Date.now()-Date.parse(c.at)<31536e6&&(!a||'ads' in c))return}catch(e){}if(!document.body.classList.contains('kb'))document.getElementById('consent').hidden=false})()</script>
  <dialog class="consent-dialog" id="consent-dialog" aria-labelledby="consent-dialog-title">
    <form method="dialog" class="consent-dialog__form">
      <h2 class="consent-dialog__title" id="consent-dialog-title">Datenschutz-Einstellungen</h2>
      <p class="consent-dialog__lead">Wählen Sie, welche Dienste wir nutzen dürfen. Ihre Auswahl gilt 12 Monate und lässt sich jederzeit ändern.</p>
      <ul class="consent-dialog__list">
        <li>
          <label class="check"><input type="checkbox" checked disabled>${box}<span><strong>Notwendig</strong> (immer aktiv)<br>Speichert Ihre Auswahl in diesem Fenster und – solange der Tab geöffnet ist – Ihre Antworten in der Systemberechnung. Nur in Ihrem Browser.</span></label>
        </li>
        <li>
          <label class="check"><input type="checkbox" name="stats" data-consent-stats>${box}<span><strong>Statistik – Google Analytics</strong><br>Zeigt uns zusammengefasst, welche Seiten besucht werden und wie Anfragen entstehen (Seitenaufrufe, Klicks auf Telefon, WhatsApp und E-Mail, gesendete Formulare). Anbieter: Google Ireland Limited; Daten können in die USA übertragen werden. Cookies: _ga, _ga_… (bis zu 2 Jahre).</span></label>
        </li>
        <li>
          <label class="check"><input type="checkbox" name="spam" data-consent-spam>${box}<span><strong>Spamschutz – Google reCAPTCHA</strong><br>Schützt unsere Formulare vor automatisierten Anfragen. Anbieter: Google Ireland Limited; Daten können in die USA übertragen werden. Ohne Zustimmung erreichen Sie uns per Telefon, E-Mail oder WhatsApp.</span></label>
        </li>
      </ul>
      <p class="consent-dialog__note">YouTube-Videos laden wir nur, wenn Sie ein Video anklicken. Details in der <a href="/datenschutzerklarung/">Datenschutzerklärung</a>.</p>
      <div class="consent__actions">
        <button class="btn" type="submit" value="all" data-consent="all">Alle akzeptieren</button>
        <button class="btn btn--secondary" type="submit" value="save" data-consent="save">Auswahl speichern</button>
      </div>
    </form>
  </dialog>`;

// ranges like „1–2 Werktage" / „10–25" never break at the dash: word joiners around it, in text only (not in attributes)
const keepRanges = (html) => html.replace(/>([^<]+)</g, (m, text) => `>${text.replace(/(\d)–(\d)/g, '$1&#8288;–&#8288;$2')}<`);

// overlay: false → the header starts as a solid bar (pages without a hero film)
// promo: true → year-end promo window (only PV-related pages: Home, Photovoltaik (+ München), Stromspeicher, Notstrom, Energiemanagement)
export const page = ({ title, description = '', robots = '', bodyClass = '', main, after = '', comment = '', footer = siteFooterDark, overlay = true, promo = false, head = '' }) => `<!doctype html>
<html lang="de" translate="no">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
${description ? `  <meta name="description" content="${description}">\n` : ''}${robots ? `  <meta name="robots" content="${robots}">\n` : ''}${head}  <link rel="icon" href="/assets/icons/app/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/icons/app/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/assets/icons/app/apple-touch-icon.png"><link rel="manifest" href="/assets/icons/app/site.webmanifest">
  <link rel="stylesheet" href="/dist/main.css">
  <script type="module" src="/dist/main.js"></script>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
  ${comment}
  ${overlay ? siteTop : siteTop.replace(' site-header--overlay', '')}

  <main id="main">
${keepRanges(main)}
  </main>

  ${footer}
  ${consentUI}
${promo ? `  ${promoUI()}
` : ''}${after}
</body>
</html>
`;
