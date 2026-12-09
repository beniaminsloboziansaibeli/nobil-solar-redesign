// Year-end promo „In 7 Tagen installiert" (user 2026-11-26) — a window a few seconds after the visitor answered the cookie banner.
// Module promo (src/js/modules/promo.js) decides when it shows; CSS src/css/components/promo.css. Two looks to choose from:
//   card  — non-blocking card bottom left (phones: across the bottom), page stays usable  ← ✓ user 2026-11-26
//   modal — centred window with a backdrop (kept for comparison; Google rates such interstitials on phones as intrusive)
// Card styles (user 2026-11-26: „more interesting"): dark „Sieben" (graphite, huge 7 with the sun dot) · days „Tage" (the 7-day bar
// is the picture) · stage „Bühne" (products large on white — user 2026-11-26: less orange). All three carry the 7-day bar, which fills day by day on open.
// Prototype: ?promo=card|modal, &style=dark|days|stage and &set=sigenergy|fronius switch the look and show it again even after „Schließen".
// ✓ user 2026-11-26: style „Bühne" (stage). Then a conversion review (user-supplied critique, points 1–7 accepted): the quiz is the main
// button (phone = small link; the header has it anyway), benefits instead of specs (brands stay as proof), trust row (Google 4,9 ·
// Meisterbetrieb · 10–25 J. Garantie — all approved site claims), bottom RIGHT on desktop (it covered the hero headline), shown only after
// the hero or 10 s, only on PV-related pages (page({ promo: true })), no picture on phones. No invented figures (no install counts —
// owners 2026-10-25). Products = flyer list (docs/FLYER-7-TAGE.md). All copy NEU – bitte prüfen; 7-day wording waits for the owners (Q51).
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#${name}"/></svg>`;
const pic = (name, w, h, alt) => `<picture><source srcset="/assets/images/${name}.avif" type="image/avif"><img src="/assets/images/${name}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></picture>`;

export const PROMO = {
  look: 'card', // ✓ user 2026-11-26 (card | modal) — ACF option later
  style: 'stage', // ✓ user 2026-11-26 „Bühne" (dark „Sieben" / days „Tage" kept for comparison via ?style=)
  until: '2026-12-31', // last day it shows
  eyebrow: 'Noch vor Jahresende',
  title: 'In 7 Tagen zur fertigen Solaranlage',
  days: ['Vertrag', 'Fertig installiert'], // only the two ends: the steps in between wait for the owners (FLYER Q2)
  text: 'Solaranlage, Speicher und Notstrom als Komplettpaket – wir kümmern uns um alles, Sie genießen Ihren eigenen Strom.',
  trust: [['4,9', 'bei Google', 'star'], ['Meisterbetrieb', ''], ['10–25 J.', 'Garantie']],
  quiz: ['Zum Angebot', '/solaranlage-in-7-tagen/'], // offer-7-tage DRAFT: the window leads to the offer page (was: Systemberechnung → /quiz/)
  phone: ['oder direkt anrufen:', '0821 0000000', 'tel:+498210000000'],
  note: '* Richtwert ab Vertragsabschluss – abhängig von Materialverfügbarkeit und den Gegebenheiten vor Ort.',
  set: 'fronius', // ✓ user 2026-11-26: Fronius (Sigenergy kept for comparison via &set=sigenergy)
};

// Product sets. [benefit, brand as proof] — every benefit backed by the product data (photovoltaik / stromspeicher / notstrom /
// energiemanagement .mjs, COMPANY_BENEFITS). Pictures = tight crops of the licensed 1200² cut-outs (devices filled ~40 % of the frame).
const AIKO = ['Viel Solarstrom auf wenig Dachfläche – auch bei Teilverschattung', 'AIKO Solarmodule'];
const ONE_HAND = ['Planung, Montage und Anmeldung beim Netzbetreiber aus einer Hand', 'Nobil Solar'];
const AIKO_PIC = ['products/aiko-neostar-3s54', 330, 450, 'Solarmodul AIKO Neostar 3S+54'];
export const SETS = {
  sigenergy: {
    label: 'Sigenergy',
    products: [AIKO_PIC, ['products/sigenstor-tight', 505, 940, 'Sigenergy SigenStor Energiespeicher'], ['products/sigen-energy-gateway-tight', 545, 850, 'Sigen Energy Gateway']],
    items: [AIKO, ['Solarstrom auch abends nutzen – Speicher inklusive', 'Sigenergy SigenStor'], ['Licht und Heizung bleiben an, wenn das Netz ausfällt', 'Sigen Energy Gateway'], ONE_HAND],
  },
  // Fronius: inverter and battery are two devices; no „0 ms“ figure → „versorgt“, not „ohne Unterbrechung“ (energiemanagement.mjs)
  fronius: {
    label: 'Fronius',
    products: [AIKO_PIC, ['products/fronius-reserva-tight', 590, 1035, 'Fronius Reserva Batteriespeicher'], ['products/fronius-gen24-tight', 600, 622, 'Fronius Hybrid-Wechselrichter GEN24 Plus']],
    items: [AIKO, ['Solarstrom auch abends nutzen – Speicher inklusive', 'Fronius Reserva · 10 Jahre Garantie'], ['Ihr Haus bleibt bei einem Stromausfall versorgt', 'Fronius GEN24 Plus · Backup Controller'], ONE_HAND],
  },
};

const days = (p) => `<div class="promo__days">
        <ol class="promo__bar" aria-label="7 Tage vom Vertrag bis zur fertigen Anlage">${[1, 2, 3, 4, 5, 6, 7].map((d) => `<li style="--i: ${d}"><span class="visually-hidden">Tag ${d}</span></li>`).join('')}</ol>
        <p class="promo__ends" aria-hidden="true"><span>Tag 1 · ${p.days[0]}</span><span>Tag 7 · ${p.days[1]}</span></p>
      </div>`;

// the prototype carries both sets (the inactive one hidden, its lazy pictures never load); ?set=fronius switches. WP: only the chosen set.
export const promoUI = (p = PROMO) => `<dialog class="promo promo--${p.look} promo--${p.style}${p.style === 'dark' ? ' on-dark' : ''}" id="promo" aria-labelledby="promo-title" data-module="promo" data-look="${p.look}" data-style="${p.style}" data-until="${p.until}">
    ${Object.entries(SETS).map(([k, set]) => `<div class="promo__media" data-set="${k}"${k === p.set ? '' : ' hidden'}>${set.products.map(([n, w, h, a]) => pic(n, w, h, a)).join('')}</div>`).join('\n    ')}
    <div class="promo__body">
      <p class="eyebrow">${p.eyebrow}</p>
      <div class="promo__head">
        <p class="promo__num" aria-hidden="true">7<span class="promo__unit">Tage</span></p>
        <h2 class="promo__title" id="promo-title">${p.title}<span aria-hidden="true">*</span></h2>
      </div>
      ${days(p)}
      <p class="promo__text">${p.text}</p>
      ${Object.entries(SETS).map(([k, set]) => `<ul class="promo__list" data-set="${k}"${k === p.set ? '' : ' hidden'}>${set.items.map(([b, brand]) => `<li>${icon('check')}<span>${b}<small>${brand}</small></span></li>`).join('')}</ul>`).join('\n      ')}
      <div class="promo__actions">
        <a class="btn" href="${p.quiz[1]}" data-promo-go>${p.quiz[0]}${icon('arrow-right')}</a>
        <p class="promo__call">${p.phone[0]} <a href="${p.phone[2]}" data-promo-go>${icon('phone')}${p.phone[1]}</a></p>
      </div>
      <ul class="promo__trust" aria-label="Darauf können Sie sich verlassen">${p.trust.map(([a, b, star]) => `<li>${star ? icon('star') : ''}<strong>${a}</strong>${b ? ` ${b}` : ''}</li>`).join('')}</ul>
      <p class="promo__note">${p.note}</p>
    </div>
    <button class="icon-btn icon-btn--s promo__close" type="button" aria-label="Schließen" data-promo-close>${icon('close')}</button>
  </dialog>`;
