// 404, Impressum, Datenschutz (task 3.8). Legal layout = the approved Ratgeber reading layout (blog A „Seitenleiste":
// sticky table of contents + reading progress, module article) — calm, no wow. Texts: docs/content/impressum.md (live, typos
// fixed — DESIGN §7p) + datenschutzerklarung-neu.md (new text for the new site, 2026-10-26). Everything that needs a legal
// decision is a [[TODO]] + OPEN-QUESTIONS.
// 404: the big „4●4" — the sun is the zero. Variants A „Hell" / B „Dunkel".
import fs from 'node:fs';
import path from 'node:path';
import { root, S } from './home-data.mjs';
import { icon, TEL } from './home.mjs';
import { toc } from './blog.mjs';

const EMAIL = '<a href="mailto:info@example.com">info@example.com</a>';
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const slug = (t) => t.toLowerCase().replace(/[­]/g, '').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// plain URLs in the text become links; the CleanTalk-masked address becomes the real one
const inline = (t) => esc(t)
  .replace(/of\*{4}@\*{9}ar\.de/g, EMAIL)
  .replace(/(https?:\/\/[a-z0-9][^\s)]*?)([.,;]?)(?=\s|\)|$)/gi, '<a href="$1" rel="noopener">$1</a>$2');

/** Very small Markdown → HTML for the extracted legal pages (#–####, paragraphs, "- " lists). */
const fromMarkdown = (file) => {
  const lines = fs.readFileSync(path.join(root, 'docs/content', file), 'utf8').split('\n');
  const start = lines.findIndex((l) => l.startsWith('# '));
  const end = lines.findIndex((l) => l.startsWith('Feld: Vollständiger Name'));
  const body = lines.slice(start + 1, end === -1 ? undefined : end);
  const out = [], tocItems = [];
  let list = [];
  const flush = () => { if (list.length) { out.push(`<ul>${list.map((li) => `<li>${inline(li)}</li>`).join('')}</ul>`); list = []; } };
  for (const raw of body) {
    const l = raw.trim();
    if (!l) continue;
    const h = l.match(/^(#{2,4}) (.*)$/);
    if (h) {
      flush();
      const level = h[1].length, text = h[2].replace(/­/g, '');
      if (level === 2) {
        const id = slug(text);
        tocItems.push({ id, text: text.replace(/^\d+\.\s*/, '') }); // the TOC numbers itself
        out.push(`<h2 id="${id}">${esc(text)}</h2>`);
      } else out.push(`<h${level}>${esc(text)}</h${level}>`);
    } else if (l.startsWith('- ')) list.push(l.slice(2));
    else { flush(); out.push(`<p>${inline(l)}</p>`); }
  }
  flush();
  return { body: out.join('\n'), toc: tocItems };
};

const crumbs = (label, href) => `<nav class="breadcrumb" aria-label="Brotkrümelnavigation">
            <ol><li><a href="/">Startseite</a></li><li><a href="${href}" aria-current="page">${label}</a></li></ol>
          </nav>`;

// ---------- Datenschutz: the NEW text for the new site (docs/content/datenschutzerklarung-neu.md, task 5.3, 2026-10-26 —
// draft, to be checked by the owner's lawyer) in the reading layout (sticky TOC + progress). The live text stays in
// docs/content/datenschutzerklarung.md for reference. ----------
const DS = fromMarkdown('datenschutzerklarung-neu.md');
const datenschutzMain = `<article class="article article--side legal" aria-labelledby="hero-title" data-module="article">
      <div class="read-progress" aria-hidden="true"><span></span></div>
      <div class="container">
        <header class="article-head">
          ${crumbs('Datenschutz', '/datenschutzerklarung/')}
          <p class="eyebrow">Rechtliches</p>
          <h1 class="article-head__title" id="hero-title">Datenschutzerklärung</h1>
        </header>
        <div class="article__grid">
          <aside class="article__aside">
          ${toc({ toc: DS.toc })}
          </aside>
          <div class="article__main">
            <!-- NEU – Entwurf für die neue Website (2026-10-26), vor dem Livegang vom Anwalt / DSGVO-Fachkraft prüfen lassen -->
            <div class="prose article-body legal__body">
            ${DS.body.replace(/\n/g, '\n            ')}
            </div>
          </div>
        </div>
      </div>
    </article>`;

// ---------- Impressum (public case study: all facts are FICTIONAL placeholders): the facts as label → value rows; typos and foreign words fixed (DESIGN §7p) ----------
const row = (label, value) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;
const impressumMain = `<article class="article legal legal--imprint" aria-labelledby="hero-title">
      <div class="container">
        <header class="article-head">
          ${crumbs('Impressum', '/impressum/')}
          <p class="eyebrow">Rechtliches</p>
          <h1 class="article-head__title" id="hero-title">Impressum</h1>
        </header>
        <div class="legal__grid">
          <section aria-labelledby="angaben-title">
            <h2 class="legal__h2" id="angaben-title">Angaben gemäß § 5 DDG</h2>
            <dl class="legal__facts">
              ${row('Unternehmen', 'Musterfirma GmbH')}
              ${row('Anschrift', 'Musterstraße 1<br>86150 Augsburg')}
              ${row('Vertreten durch', 'Max Mustermann (Geschäftsführer)')}
              ${row('Handelsregister', 'HRB 00000')}
              ${row('Registergericht', 'Amtsgericht Augsburg')}
            </dl>
          </section>
          <section aria-labelledby="kontakt-title">
            <h2 class="legal__h2" id="kontakt-title">Kontakt</h2>
            <dl class="legal__facts">
              ${row('Telefon', '<a href="tel:+498210000000">0821 0000000</a>')}
              ${row('E-Mail', EMAIL)}
            </dl>
          </section>
          <section aria-labelledby="ust-title">
            <h2 class="legal__h2" id="ust-title">Umsatzsteuer-ID</h2>
            <dl class="legal__facts">
              ${row('Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz', 'DE000000000')}
            </dl>
          </section>
          <section aria-labelledby="streit-title">
            <h2 class="legal__h2" id="streit-title">Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
            <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
          </section>
          <section aria-labelledby="beruf-title">
            <h2 class="legal__h2" id="beruf-title">Berufsrechtliche Angaben</h2>
            <dl class="legal__facts">
              ${row('Zuständige Kammer', 'Handwerkskammer für Schwaben')}
              ${row('Berufsbezeichnung', 'Elektrotechnikermeister (Erika Musterfrau), verliehen in Deutschland')}
              ${row('Berufsrechtliche Regelungen', 'Handwerksordnung (HwO)')}
            </dl>
          </section>
        </div>
        <p class="legal__more"><a class="link-arrow" href="/datenschutzerklarung/">Datenschutzerklärung ${icon('arrow-right')}</a></p>
      </div>
    </article>`;

// ---------- 404: „4●4", the sun is the zero; ways back ----------
const ways = [
  ['Startseite', '/'],
  ...S.map((s) => [s.name, s.href]),
  ['Projekte', '/projects/'],
  ['Ratgeber', '/blog/'],
  ['Kontakt', '/kontakt/'],
];
const notFound = (dark = false, k = '') => `<section class="nf${dark ? ' nf--dark on-dark' : ''}" aria-labelledby="hero-title${k}">
      <div class="container nf__grid">
        <div class="nf__text">
          <p class="nf__code" aria-hidden="true">4<span class="nf__sun"></span>4</p>
          <h1 class="nf__title" id="hero-title${k}">Seite nicht gefunden</h1>
          <p class="nf__lead">Vielleicht wurde sie verschoben oder die Adresse enthält einen Tippfehler. Hier geht es weiter:</p>
          <div class="nf__actions"><a class="btn" href="/">Zurück zur Startseite</a><span class="nf__call">oder anrufen: ${TEL}</span></div>
        </div>
        <nav class="nf__ways" aria-labelledby="ways-title${k}">
          <h2 class="eyebrow" id="ways-title${k}">Das könnte Sie interessieren</h2>
          <ul class="link-rows">
            ${ways.slice(1).map(([name, href]) => `<li><a class="link-row" href="${href}"><span class="link-row__title">${name}</span>${icon('arrow-right')}</a></li>`).join('\n            ')}
          </ul>
        </nav>
      </div>
    </section>`; // NEU – bitte prüfen (live: English „Error 404: Page not found")

export const PAGES = {
  datenschutz: { title: 'Datenschutzerklärung | Nobil Solar', main: datenschutzMain },
  impressum: { title: 'Impressum | Nobil Solar', main: impressumMain },
};
export const NOT_FOUND = { title: 'Seite nicht gefunden | Nobil Solar', robots: 'noindex' };
export const NF_VARIANTS = { light: (k) => notFound(false, k), dark: (k) => notFound(true, k) };
