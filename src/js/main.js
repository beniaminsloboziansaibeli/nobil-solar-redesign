// JS entry — bundled by esbuild into dist/main.js, loaded on every page as <script type="module">.
// Content is always in the HTML; JS only enhances it (CLAUDE.md §6).
//
// Site-wide features are set up at the top of this file: header + scroll reveals (bundled), smooth scroll (own chunk).
// Motion helpers live in ./motion/ (Lenis, reveals, the lazy GSAP loader). Everything else is one file per feature in ./modules/
// with `export default function init(root)`, lazy-loaded only on pages that contain its markup:
//   <section data-module="faq"> → import('./modules/faq.js') → init(section)
// This keeps the initial JS small (budget: 120 KB gz).

import initHeader from './modules/header.js';
import { initReveal } from './motion/reveal.js';

// site-wide, needed on first interaction → bundled into main.js, not lazy
const siteHeader = document.querySelector('[data-site-header]');
if (siteHeader) initHeader(siteHeader);

initReveal();

// smooth wheel scrolling on every page — its own small chunk, loaded right after the first paint
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  import('./motion/smooth-scroll.js').then(({ initSmoothScroll }) => initSmoothScroll());
}

const modules = {
  // faq: () => import('./modules/faq.js'),
  switcher: () => import('./modules/switcher.js'),
  herovideo: () => import('./modules/herovideo.js'),
  sunrise: () => import('./modules/sunrise.js'),
  ytfacade: () => import('./modules/ytfacade.js'),
  quiz: () => import('./modules/quiz.js'),
  form: () => import('./modules/form.js'), // WordPress: enquiry forms → Contact Form 7 (+ reCAPTCHA after consent)
  energyflow: () => import('./modules/energyflow.js'), // service pages: the house through one day
  house3d: () => import('./modules/house3d.js'), // 3D house on the energy-flow stage (Three.js, lazy)
  rail: () => import('./modules/rail.js'),
  tabs: () => import('./modules/tabs.js'),
  counter: () => import('./modules/counter.js'),
  parallax: () => import('./modules/parallax.js'), // pulls in GSAP + ScrollTrigger (lazy)
  composer: () => import('./modules/composer.js'),
  toggle: () => import('./modules/toggle.js'),
  fold: () => import('./modules/fold.js'),
  promo: () => import('./modules/promo.js'), // year-end promo window, after the consent choice (2026-11-26)
  consent: () => import('./modules/consent.js'), // own cookie banner + „Cookie-Einstellungen" (every page) // service pages: „Ihre Vorteile" = accordion on phones
  variants: () => import('./modules/variants.js'), // prototype configurator
  filter: () => import('./modules/filter.js'), // Ratgeber topic chips
  article: () => import('./modules/article.js'), // Ratgeber: reading progress + table of contents
  numstage: () => import('./modules/numstage.js'), // Ratgeber C „Zahlen“: key figures stage
  quizhouse: () => import('./modules/quizhouse.js'), // /quiz/: the house builds itself from the answers
};

for (const root of document.querySelectorAll('[data-module]')) {
  const load = modules[root.dataset.module];
  if (load) load().then(({ default: init }) => init(root));
  else console.warn(`Unknown data-module "${root.dataset.module}"`, root);
}
