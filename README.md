# Nobil Solar — full redesign of a solar energy website

**Case study** · live site: **[nobil-solar.de](https://nobil-solar.de)** · client: Nobil GmbH, Augsburg (Germany)
· timeline: October – December 2026 · role: concept, design, front-end, WordPress theme, QA, launch

| Before (old site, October 2026) | After (new site, live) |
|---|---|
| ![Home page before, desktop](docs/case-study/before-home-1440.jpg) | ![Home page after, desktop](docs/case-study/after-home-1440.jpg) |
| ![Home page before, mobile](docs/case-study/before-home-375.jpg) | ![Home page after, mobile](docs/case-study/after-home-375.jpg) |

> The screenshots are taken from the public site. This repository does **not** contain the client's texts, photos or data;
> see [What is not in this repository](#what-is-not-in-this-repository).

---

## The problem

Nobil is an installation company in Augsburg (photovoltaics, batteries, heat pumps, air conditioning, wallboxes).
The old site did not show the quality of the company and did not lead visitors to a quote request:

- **it looked like a template**: weak hierarchy, too much orange, generic photos, even chunks of CSS printed as text on the page
  (visible in the “before” screenshot);
- **heavy** on mobile: a WordPress theme with an old front-end ported from Astro, and plugins loading their scripts everywhere;
- **weak trust signals** for the German market (concrete numbers, warranties, real local projects), and consent and
  third-party services had to be brought in line with GDPR (DSGVO);
- no clear path to “Beratung / Angebot” (consultation / quote).

Constraints: URLs stay the same (SEO), IONOS shared hosting, **PHP 7.4** (upgraded only after testing), German-only content,
one-click rollback.

## What I built

1. **Static prototype** (`prototype/`): every page built and approved first in plain HTML, using the real CSS/JS system.
   A/B/C variants side by side (the `*-kombi.html` pages have a bar for choosing the variant of each section).
2. **Design system**: tokens (colours, fluid type scale, spacing, radii, shadows, durations), a single typeface (Geist),
   orange used only as an accent (“the dot is the sun”), `media-ph` placeholders with the final aspect ratio of every photo.
3. **New WordPress theme `nobil-v2`** (`theme/nobil-v2/`) that uses **exactly the same** `src/` as the prototype.
   Installed next to the old theme, so rolling back is one click.
   Content as ACF *flexible content*, fields generated from code (`tools/acf-fields.mjs` → `acf-json/`), automated import
   prototype → WordPress (`tools/proto/export-wp.mjs` + `tools/wp/import-content.php`).
4. **Planned “wow” moments, one per page:** a regional map with points spreading out from Augsburg, energy flowing through an
   isometric house (on every service page), a power outage on the backup-power page (the neighbours go dark, your house stays lit),
   a key figure on blog posts. All have a static version for `prefers-reduced-motion`, and the content stays in the HTML.
5. **Conversion:** one primary CTA per screen, phone + WhatsApp always at hand, a step-by-step “Systemberechnung” quiz,
   forms with accessible validation, a custom consent banner (no external CMP).

## Architecture

```
src/css/   main.css → @layer tokens, base, layout, components (30+), sections (30+), utilities
src/js/    main.js (1.6 KB gz) + 24 lazily loaded modules via data-module="<name>"
prototype/ HTML pages generated from tools/proto/*.mjs (one source for content + markup)
theme/     nobil-v2: functions.php, inc/ (ACF, SEO, forms, consent, data retention), template-parts/sections/
tools/     build, generators, QA, deploy, images, fonts, e-mail signatures
```

- **Modern CSS, no framework:** custom properties, `@layer`, native nesting, `clamp()`, container queries.
  No hard-coded values in components; everything goes through tokens.
- **No-framework JS:** ES modules; every feature (menu, quiz, consent, YouTube facade, map, 3D house…) is a module
  loaded only when the page has `data-module="…"`. GSAP + ScrollTrigger and Lenis only where needed, Three.js only for the 3D house.
- **Build with esbuild** (the only dev dependency) and a custom dev server with live reload / CSS hot-swap.
- **Performance budget checked on every build:** initial JS ≤ 120 KB gz (actual: **1.6 KB**), CSS ≤ 60 KB gz (actual: 54.7 KB).
- **PHP 7.4 and 8.x compatible**, tested automatically (`tools/qa/php82/`), because the server upgrade came only after launch.
- **GDPR by design:** self-hosted fonts, YouTube through a `youtube-nocookie.com` facade only after a click, reCAPTCHA and
  Google Analytics only after consent; withdrawing consent deletes the cookies.

## Automation and QA tools

| Tool | What it does |
|---|---|
| `tools/build.js` | build + watch + dev server (127.0.0.1 only), gzip size report against the budget |
| `tools/proto/*.mjs` | generates every prototype page from data + components (`npm run proto`) |
| `tools/acf-fields.mjs` | defines the ACF fields in code → versioned JSON |
| `tools/proto/export-wp.mjs`, `tools/wp/*.php` | moves approved content from the prototype into WordPress (also as a plugin, for hosts without SSH) |
| `tools/theme-sync.mjs`, `tools/deploy/package.mjs` | copies assets into the theme, builds release packages from a commit, not from the working copy |
| `tools/deploy/push-theme.mjs` | key-based SFTP deploy: upload to `nobil-v2.new`, then two renames, so the theme is never half-deployed; `--rollback` |
| `tools/review-pages.mjs` | every page at 375 / 768 / 1440 px + reduced motion: errors, overflow, headings, basic a11y, dead links, LCP/CLS, bytes |
| `tools/qa/axe.mjs`, `links.mjs`, `lighthouse.sh`, `smoke.mjs`, `interactions.mjs` | axe-core WCAG 2.2, link crawler, Lighthouse, post-deploy smoke test, interaction tests (menu, quiz, forms) |
| `tools/consent-audit.mjs` | checks which requests go to other domains before / after consent |
| `tools/screenshot-pages.mjs`, `tools/section-shots.mjs`, `tools/compare-html.mjs` | screenshots via the Chrome DevTools Protocol, no dependencies |
| `tools/optimize-images.sh`, `tools/font-subset.py`, `tools/logo-kit.mjs` | AVIF/WebP, font subsetting, logo variants |
| `tools/email-signature/` | Outlook signature generator (table-based HTML, works in classic / web / Mac Outlook) |
| `presentation/` | the concept presentation: screenshots → HTML deck → PDF, plus a ~45 s film of the prototype |

## Stack

HTML · modern CSS (layers, nesting, container queries) · JavaScript ES modules · esbuild · GSAP / ScrollTrigger · Lenis ·
Three.js · WordPress + ACF Pro + Contact Form 7 · PHP 7.4/8.x · Node.js (tooling) · Python (content extraction, fonts) ·
Chrome DevTools Protocol · axe-core · Lighthouse · Claude Code (see `CLAUDE.md` and `.claude/commands/`).

## Results

- **Launched on 20 November 2026**, on the same URLs, with the old theme kept for rollback.
- **Lighthouse on the live site (mobile):** performance **≥ 90** on all 12 measured pages (after the consent banner fix), accessibility 96–100,
  best practices and SEO 100; desktop 92–100. CLS ≤ 0.025, TBT ≤ 20 ms.
- **Accessibility:** zero WCAG 2.0–2.2 A/AA violations (axe-core, 20 page types × 2 widths + open states); menu,
  accordions, quiz and forms fully keyboard-operable.
- **Links:** 0 dead links, assets or anchors across all 31 pages in the sitemap.
- **Cross-browser:** Chrome, Firefox, Safari (WebKit): 20 page types × 15 configurations.
- Full details: [`docs/QA.md`](docs/QA.md).

## How to run

```bash
npm install
npm run dev      # http://localhost:5173 — the prototype with placeholders
npm run build    # production build + budget report
npm run proto    # regenerate the prototype pages
```

For deploys: copy `.env.example` to `.env` and fill in the SFTP details (they are not in the repository).

## What is not in this repository

This repository is a **cleaned copy** of the real project, with a fresh history:

- **images** (team, customers, products, partner logos, certifications, the hero video) are replaced by placeholders
  with the same names and dimensions, so everything still builds and runs;
- **Impressum and privacy policy** use fictional data (Musterfirma GmbH, Max Mustermann); customer and team names, phone numbers,
  e-mail addresses and video IDs are replaced with fictional data;
- **internal documents** (content inventory, competitor analysis, work log, client questionnaires, Google Ads)
  and **server details** were removed; `docs/DESIGN.md`, `MIGRATION.md`, `QA.md`, `ROADMAP.md`, `RUNBOOK.md` remain;
- **fonts** are all under the SIL Open Font License (see `src/assets/fonts/LICENSES.md`).

The “Nobil” name and logo belong to the client and appear here with their permission.

## License

The code is under the [MIT](LICENSE) license. Exceptions: the “Nobil” name and logo (the client's), the fonts (SIL OFL 1.1)
and the screenshots of the live site; details in [`NOTICE`](NOTICE).

---

Concept, design and implementation: **Beniamin Slobozian-Saibeli**
