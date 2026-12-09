// Ratgeber / Blog (task 3.6) — list /blog/ + article /blog/<slug>/. Articles: tools/proto/data/blog/*.json, cleaned from the
// live posts by tools/blog-import.py (semantic HTML, no inline styles, h2 ids). No major wow (DESIGN §7c): a reading progress
// bar + table of contents. No article pictures: the live ones are AI images (§6b-6) → typographic list, media-ph only in A.
// Variants: list A „Karten" (featured + article cards) / B „Index" (featured on graphite, typographic rows) ·
// article A „Seitenleiste" (sticky TOC left) / B „Zentriert" (one column, TOC box under the lead).
import fs from 'node:fs';
import path from 'node:path';
import { contactPanel, icon, requestBlock } from './home.mjs';

const DIR = path.resolve(import.meta.dirname, 'data/blog');
export const POSTS = fs.readdirSync(DIR).filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')))
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((p, i) => ({ ...p, n: i + 1 }));
const CATS = [...new Set(POSTS.map((p) => p.category))];
const excerpt = (p, max = 170) => (p.lead.length > max ? `${p.lead.slice(0, p.lead.lastIndexOf(' ', max))} …` : p.lead);
const meta = (p) => `<time datetime="${p.date}">${p.dateText}</time> · ${p.minutes} Min. Lesezeit`;
const media = (p, ratio = '3 / 2') =>
  `<div class="media-ph is-proto" data-media="B${p.n} · ${ratio.replaceAll(' ', '')}" style="--ratio: ${ratio}" role="img" aria-label="Titelbild: ${p.h1} (Platzhalter)">${icon('map-pin')}</div>`;

// ---------- list: head + topic filter (module filter; without JS every article stays visible) ----------
const head = (k = '') => `<div class="blog-head">
          <nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="/blog/" aria-current="page">Ratgeber</a></li></ol>
          </nav>
          <p class="eyebrow">Ratgeber</p>
          <h1 class="blog-head__title" id="hero-title${k}">Ratgeber</h1>
          <p class="blog-head__lead">Aktuelle Artikel, Tipps und Neuigkeiten rund um Solarenergie, Photovoltaik und nachhaltige Energielösungen.</p>
        </div>`;
const chips = (k = '') => `<div class="blog-filter" role="group" aria-label="Nach Thema filtern">
          <button class="chip" type="button" data-filter="" aria-pressed="true">Alle <span>${POSTS.length}</span></button>
          ${CATS.map((c) => `<button class="chip" type="button" data-filter="${c}" aria-pressed="false">${c} <span>${POSTS.filter((p) => p.category === c).length}</span></button>`).join('\n          ')}
        </div>
        <p class="visually-hidden" aria-live="polite" data-filter-status></p>`;

// A „Karten": newest article large (text + picture), the rest as article cards (1KOMMA5° Ratgeber)
const listCards = (k = '') => {
  const [top, ...rest] = POSTS;
  return `<section class="section blog-list" aria-labelledby="hero-title${k}" data-module="filter">
      <div class="container">
        ${head(k)}
        <article class="blog-featured" data-cat="${top.category}">
          <div class="blog-featured__text">
            <p class="blog-meta"><span class="blog-meta__cat">${top.category}</span>${meta(top)}</p>
            <h2 class="blog-featured__title"><a class="card__link" href="${top.url}">${top.h1}</a></h2>
            <p class="blog-featured__lead">${excerpt(top, 240)}</p>
            <span class="link-arrow" aria-hidden="true">Weiterlesen ${icon('arrow-right')}</span>
          </div>
          ${media(top)}
        </article>
        ${chips(k)}
        <ul class="cards blog-grid">
          ${rest.map((p) => `<li class="card card--article" data-cat="${p.category}">
            <div class="card__body">
              <span class="card__meta">${p.category} · ${p.minutes} Min.</span>
              <h3><a class="card__link" href="${p.url}">${p.h1}</a></h3>
            </div>
            <div class="card__media">${media(p)}</div>
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>`;
};

// B „Index": newest article on a graphite band (bold), then every article as a typographic row — no fake pictures
const listIndex = (k = '') => {
  const [top] = POSTS;
  return `<section class="blog-list blog-list--index" aria-labelledby="hero-title${k}" data-module="filter">
      <div class="container">
        ${head(k)}
      </div>
      <div class="container">
        <article class="blog-lead on-dark">
          <p class="blog-meta"><span class="blog-meta__cat">Neu · ${top.category}</span>${meta(top)}</p>
          <h2 class="blog-lead__title"><a class="card__link" href="${top.url}">${top.h1}</a></h2>
          <p class="blog-lead__text">${excerpt(top, 260)}</p>
          <span class="blog-lead__more" aria-hidden="true">Artikel lesen <span class="icon-btn icon-btn--accent icon-btn--s">${icon('arrow-right')}</span></span>
        </article>
      </div>
      <div class="container section section--end">
        <div class="blog-index__bar">
          <h2 class="blog-index__title" id="alle-title${k}">Alle Artikel</h2>
          ${chips(k)}
        </div>
        <ol class="blog-rows" aria-labelledby="alle-title${k}">
          ${POSTS.map((p) => `<li class="blog-row" data-cat="${p.category}">
            <p class="blog-row__meta"><span class="blog-meta__cat">${p.category}</span><time datetime="${p.date}">${p.dateText}</time></p>
            <h3 class="blog-row__title"><a class="card__link" href="${p.url}">${p.h1}</a></h3>
            <p class="blog-row__text">${excerpt(p)}</p>
            <span class="blog-row__time">${p.minutes} Min. ${icon('arrow-right')}</span>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>`;
};

export const LIST_PAGE = {
  title: 'Ratgeber | Nobil Solar – Wissen zu Photovoltaik, Speicher &amp; Wärmepumpe', // NEU (live: „Blog - Nobil")
  description: 'Aktuelle Artikel, Tipps und Neuigkeiten rund um Solarenergie, Photovoltaik und nachhaltige Energielösungen.',
};

// ---------- C „Zahlen" / „Bühne": every article has ONE key figure, taken from its own text (never invented).
// WP (4.3): ACF fields Kennzahl (pre, num, unit, label) per post; count = the number counts up (plain numbers only).
const KEY = {
  'waermepumpe-kosten-was-kostet-kauf-einbau-und-betrieb-wirklich': { pre: 'bis zu', num: '70', unit: '%', label: 'staatliche Förderung für Ihre Wärmepumpe', count: true },
  'photovoltaik-mit-oder-ohne-speicher': { pre: 'rund', num: '29', unit: 'ct', label: 'ist jede selbst genutzte Kilowattstunde wert', count: true },
  'photovoltaik-fehler-die-9-teuersten-planungsfehler': { pre: 'bis zu', num: '40', unit: '%', label: 'Jahresertrag kostet schon ein kleiner Schatten', count: true },
  'gasheizung-umruesten-auf-waermepumpe': { pre: 'ca.', num: '20.400', unit: '€', label: 'Ersparnis in 20 Jahren – Rechenbeispiel Wärmepumpe statt Gas', count: true },
  'photovoltaik-foerderung-2026': { pre: '', num: '0', unit: '%', label: 'Mehrwertsteuer auf Solaranlage und Speicher', count: false },
  'waermepumpe-funktionsweise-wie-arbeitet-eine-waermepumpe-wirklich': { pre: '', num: '3–5', unit: 'kWh', label: 'Wärme aus einer Kilowattstunde Strom', count: false },
  'solarenergie-vorteile-nachteile': { pre: 'ab', num: '4,1', unit: 'ct', label: 'pro kWh – Solarstrom ist die günstigste Stromquelle (Fraunhofer ISE)', count: true },
  'solar-klimaanlage-funktionsweise-kosten-und-foerderung-in-deutschland': { pre: 'fast', num: '0', unit: '€', label: 'Netzstrom fürs Kühlen an sonnigen Tagen', count: false },
};
export { KEY }; // tools/proto/export-wp.mjs (WordPress import)
const keyNum = (p, cls) => { const x = KEY[p.slug]; return `<span class="${cls}">${x.pre ? `<small>${x.pre}</small>` : ''}<span${x.count ? ' data-num' : ''}>${x.num}</span><small class="${cls}-unit">${x.unit}</small></span>`; };
const teaser = (p) => { const m = p.body.match(/callout--answer"><p>(?:<strong>[^<]*<\/strong>)?\s*(.*?)<\/p>/); return m ? m[1].replace(/<[^>]+>/g, '') : excerpt(p, 200); };

// C „Zahlen": the whole list is a dark stage of giant numbers — the one in the middle of the screen lights up (sun glow),
// counts up and fills the sticky panel with its article. Phones: the teaser sits under each number. No JS: a plain list.
const listStage = (k = '') => `<section class="blog-stage on-dark" aria-labelledby="hero-title${k}" data-module="numstage">
      <div class="container">
        <div class="blog-head blog-stage__head">
          <nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="/blog/" aria-current="page">Ratgeber</a></li></ol>
          </nav>
          <p class="eyebrow">Ratgeber</p>
          <h1 class="blog-head__title" id="hero-title${k}">Ratgeber</h1>
          <p class="blog-head__lead">${POSTS.length} Artikel, ${POSTS.length} Zahlen – das Wichtigste rund um Solarenergie, Speicher und Wärmepumpe auf einen Blick.</p>
        </div>
        <div class="numstage">
          <ol class="numstage__list">
            ${POSTS.map((p, i) => `<li class="numstage__item"${i === 0 ? ' data-active' : ''}>
              <a class="numstage__link" href="${p.url}">
                ${keyNum(p, 'numstage__num')}
                <span class="numstage__label">${KEY[p.slug].label}</span>
                <span class="numstage__title">${p.h1}</span>
              </a>
              <p class="numstage__teaser">${teaser(p)}</p>
              <p class="numstage__meta"><span class="blog-meta__cat">${p.category}</span>${p.minutes} Min. Lesezeit</p>
            </li>`).join('\n            ')}
          </ol>
          <div class="numstage__panel" aria-hidden="true">
            <span class="numstage__sun"></span>
            <p class="numstage__meta" data-panel-meta><span class="blog-meta__cat">${POSTS[0].category}</span>${POSTS[0].minutes} Min. Lesezeit</p>
            <p class="numstage__panel-title" data-panel-title>${POSTS[0].h1}</p>
            <p class="numstage__panel-text" data-panel-text>${teaser(POSTS[0])}</p>
            <span class="blog-lead__more">Artikel lesen <span class="icon-btn icon-btn--accent icon-btn--s">${icon('arrow-right')}</span></span>
          </div>
        </div>
      </div>
    </section>`;

export const LIST = { cards: listCards, index: listIndex, stage: listStage };

// ================= article =================
export const toc = (p, k = '', open = false) => `<nav class="toc" aria-labelledby="toc-title${k}">
          <details class="toc__box"${open ? ' open' : ''} data-toc-details>
            <summary class="toc__summary"><span id="toc-title${k}">Inhalt</span><span class="toc__count">${p.toc.length} Abschnitte</span>${icon('chevron-down')}</summary>
            <ol class="toc__list">
              ${p.toc.map((t) => `<li><a href="#${t.id}${k}">${t.text}</a></li>`).join('\n              ')}
            </ol>
          </details>
        </nav>`;
const suffixIds = (body, k) => (k ? body.replace(/<h2 id="([^"]+)"/g, `<h2 id="$1${k}"`) : body);

const articleHead = (p, k = '') => `<header class="article-head">
          <nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="/blog/">Ratgeber</a></li><li><a href="${p.url}" aria-current="page">${p.category}</a></li></ol>
          </nav>
          <p class="eyebrow"><a class="link" href="${p.categoryUrl}">${p.category}</a></p>
          <h1 class="article-head__title" id="hero-title${k}">${p.h1}</h1>
          <p class="blog-meta article-head__meta"><span>Nobil Solar</span>${meta(p)}</p>
        </header>`;
const share = (p) => {
  const u = encodeURIComponent(`https://nobil-solar.de${p.url}`);
  return `<p class="article-share">Teilen:
            <a class="link" href="https://wa.me/?text=${encodeURIComponent(p.h1)}%20${u}" rel="noopener">WhatsApp</a>
            <a class="link" href="https://www.facebook.com/sharer/sharer.php?u=${u}" rel="noopener">Facebook</a>
            <a class="link" href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" rel="noopener">LinkedIn</a>
          </p>`;
};
const body = (p, k) => `<div class="prose article-body">
            <p class="article-lead">${p.lead}</p>
            ${suffixIds(p.body, k).replace(/\n/g, '\n            ')}
          </div>`;

// A „Seitenleiste": TOC sticky on the left with the active section marked (phones: collapsible box above the text)
const articleSide = (p, k = '') => `<article class="article article--side" aria-labelledby="hero-title${k}" data-module="article">
      <div class="read-progress" aria-hidden="true"><span></span></div>
      <div class="container">
        ${articleHead(p, k)}
        <div class="article__grid">
          <aside class="article__aside">
          ${toc(p, k)}
          </aside>
          <div class="article__main">
          ${body(p, k)}
          ${share(p)}
          </div>
        </div>
      </div>
    </article>`;

// B „Zentriert": one reading column, the TOC box (open) right under the lead
const articleCentered = (p, k = '') => `<article class="article article--center" aria-labelledby="hero-title${k}" data-module="article">
      <div class="read-progress" aria-hidden="true"><span></span></div>
      <div class="container article__col">
        ${articleHead(p, k)}
        <p class="article-lead article-lead--top">${p.lead}</p>
        ${toc(p, k, true)}
        <div class="prose article-body">
          ${suffixIds(p.body, k).replace(/\n/g, '\n          ')}
        </div>
        ${share(p)}
      </div>
    </article>`;


// C „Bühne": dark stage head with the article's key figure; a sticky chapter bar (current section, the sun riding along the
// reading progress, „Inhalt" opens the TOC); the text in one column.
const articleStage = (p, k = '') => `<article class="article article--stage" aria-labelledby="hero-title${k}" data-module="article">
      <header class="stage-head on-dark">
        <div class="container stage-head__grid">
          <div class="stage-head__text">
            <nav class="breadcrumb" aria-label="Brotkrümelnavigation">
              <ol><li><a href="/">Startseite</a></li><li><a href="/blog/">Ratgeber</a></li><li><a href="${p.url}" aria-current="page">${p.category}</a></li></ol>
            </nav>
            <p class="eyebrow"><a class="link" href="${p.categoryUrl}">${p.category}</a></p>
            <h1 class="stage-head__title" id="hero-title${k}">${p.h1}</h1>
            <p class="blog-meta"><span>Nobil Solar</span>${meta(p)}</p>
          </div>
          <p class="stage-head__key" data-key>${keyNum(p, 'stage-head__num')}<span class="stage-head__label">${KEY[p.slug].label}</span></p>
        </div>
      </header>
      <div class="chapter-bar">
        <div class="container chapter-bar__inner">
          <p class="chapter-bar__now" aria-hidden="true"><span class="chapter-bar__n" data-chapter-n>01 / ${pad2(p.toc.length)}</span><span class="chapter-bar__title" data-chapter-title>${p.toc[0]?.text ?? ''}</span></p>
          ${toc(p, k).replace('class="toc"', 'class="toc toc--bar"')}
        </div>
        <div class="chapter-bar__track" aria-hidden="true"><span class="chapter-bar__fill"></span><span class="chapter-bar__sun-rail"><span class="chapter-bar__sun"></span></span></div>
      </div>
      <div class="container article__col">
        <div class="prose article-body">
          <p class="article-lead">${p.lead}</p>
          ${suffixIds(p.body, k).replace(/\n/g, '\n          ')}
        </div>
        ${share(p)}
      </div>
    </article>`;
const pad2 = (n) => String(n).padStart(2, '0');

export const ARTICLE = { side: articleSide, center: articleCentered, stage: articleStage };

// ---------- after the article: more from the same topic first, then the newest; closing contact ----------
export const related = (p) => {
  const more = [...POSTS.filter((o) => o.slug !== p.slug && o.category === p.category), ...POSTS.filter((o) => o.category !== p.category)].slice(0, 3);
  return `<section class="section" aria-labelledby="mehr-title">
      <div class="container">
        <div class="section-head section-head--split">
          <h2 id="mehr-title">Weitere Artikel</h2>
          <a class="link-arrow" href="/blog/">Alle Artikel ${icon('arrow-right')}</a>
        </div>
        <ol class="blog-rows blog-rows--compact">
          ${more.map((o) => `<li class="blog-row">
            <p class="blog-row__meta"><span class="blog-meta__cat">${o.category}</span><time datetime="${o.date}">${o.dateText}</time></p>
            <h3 class="blog-row__title"><a class="card__link" href="${o.url}">${o.h1}</a></h3>
            <span class="blog-row__time">${o.minutes} Min. ${icon('arrow-right')}</span>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>`;
};

// ✓ user 2026-11-19: B „Kontakt links“ (shared requestBlock) — NEU – bitte prüfen
export const closing = (p) => requestBlock({
  title: 'Persönliche Beratung statt Faustregel',
  text: 'Jedes Haus ist anders. Wir rechnen Ihr Projekt mit Ihren echten Zahlen durch – kostenlos und unverbindlich.',
  extra: `<a class="link-arrow" href="${p.categoryUrl}">Mehr zu ${p.category} ${icon('arrow-right')}</a>`,
});

export const articlePage = (p) => ({ title: `${p.title} | Nobil Solar`, description: p.description });
