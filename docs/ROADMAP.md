# Roadmap — Nobil Solar Redesign

Legend: `[ ]` open · `[~]` in progress · `[x]` done · **(U)** = needs user approval before moving on.
One session = one task line (or a small group of tightly related lines).

---

## Phase 0 — Setup & groundwork
- [x] 0.1 `git init`, `.gitignore` check, first commit.
- [x] 0.2 `package.json` + esbuild build/watch scripts + tiny static dev server; `src/` and `prototype/` skeleton.
- [x] 0.3 Extract uploads (images, logos, project photos) from `_backup/*.wpress` with `tools/extract-wpress.py`
      into `_backup/uploads/`; pick the usable ones into `src/assets/images/` (optimized AVIF/WebP).
- [x] 0.4 Screenshot current live site (all page types, 375 + 1440) → `docs/current-site/`.
- [x] 0.5 Inspiration screenshots → `docs/inspiration/screenshots/` (user is attaching some; Claude fills gaps
      via the built-in browser): ekd-solar.de, senec.com/de, enpal.de, 1komma5.com/de — hero, nav, key sections,
      footer, mobile. Tier-3 sites (alphasol, wer-solar): no screenshots needed.
- [x] 0.6 Verify & complete `docs/CONTENT.md` against the live site (texts per page, numbers, URLs).

## Phase 1 — Design direction **(U)**
- [x] 1.1 Inspiration analysis: what to take from each reference (layout, type, motion, UX) → `docs/INSPIRATION.md`.
- [x] 1.2 Audit of current site: what works / what fails (UX, hierarchy, mobile, speed, trust) → `docs/DESIGN.md §Audit`.
- [x] 1.3 Design direction: 2–3 moodboard directions (palette, type pairing, imagery style, motion personality)
      as a single comparison page `prototype/directions.html`. **(U)** user picks one.
      → Done 2026-10-07: A × B, Home = the ✓ variants on `prototype/home-kombi.html` (configurator + all alternatives kept until final approval).
- [x] 1.4 Write final `docs/DESIGN.md`: tokens, type scale, grid, spacing, radii, shadows, motion rules,
      component list, wow-moment plan per page. **(U)**
- [x] 1.5 Logo kit from `src/assets/brand/logo.svg`: cleanup, light/dark/mono, favicon + app icon, usage rules. **(U)**

## Phase 2 — Design system (prototype)
- [x] 2.1 `tokens.css`, `base.css`, fonts (self-hosted), fluid type scale, grid/container.
- [x] 2.2 Core components: buttons, links, badges, icon set (SVG sprite), cards, section headers.
- [x] 2.3 Header (sticky, mega-menu for services, mobile drawer) + footer.
- [x] 2.4 Interactive components: accordion (FAQ), tabs, slider, video facade, counters, form fields.
- [x] 2.5 Motion foundation: Lenis, GSAP/ScrollTrigger setup, reveal utilities, reduced-motion handling.
- [x] 2.6 `prototype/styleguide.html` showing everything. **(U)** → approved 2026-10-07

## Phase 3 — Page prototypes (each page **(U)**)
- [x] 3.1 Home — hero variants (2–3) **(U)**, then remaining sections. (approved 2026-10-07)
- [x] 3.2 Service page template (Photovoltaik as pilot; must work for all 6 services + city pages). (approved 2026-10-10)
- [x] 3.3 Über uns. (approved 2026-10-12)
- [x] 3.4 Kontakt (+ Danke page). (approved 2026-10-12)
- [x] 3.5 Projekte (list + single project). (approved 2026-10-12)
- [x] 3.6 Blog (list + article layout with TOC, reading progress). (approved 2026-10-12)
- [x] 3.7 Quiz / Anfrage-Funnel (multi-step) — visual redesign of the existing 5-step quiz. (approved 2026-10-12)
- [x] 3.8 404, Impressum/Datenschutz (legal layout). (approved 2026-10-12)
- [x] 3.9 Full-site review: consistency, motion density, mobile pass, Lighthouse on prototype. (2026-10-12, `docs/REVIEW-3.9.md`; Lighthouse → 5.2)
- [x] 3.10 Other service + city pages on the approved template: Stromspeicher, Wärmepumpe, Wallbox, Klimaanlage (own wow: climate per stop), Energiemanagement, Photovoltaik München, Wärmepumpen München. **(U)** (approved 2026-10-13)

## Phase 3b — Pre-launch polish (from `docs/AUDIT.md`, no owner input needed) — added 2026-10-26
Each item = one session. Copy items are NEU – bitte prüfen. Owner-dependent items stay in `docs/OPEN-QUESTIONS.md`.
- [x] 3b.1 Remaining copy from the audit: Home „Region" (heading + first sentence say the same), Kontakt lead (= SEO meta today),
      Über uns „Schreiben Sie uns" vs Kontakt „Wir freuen uns auf Ihre Nachricht", Speicher heading „Batteriespeichersysteme
      amortisieren sich …" (shorten), 2–3 proposals for the Über uns H1 **(U)**, one naming rule „Nobil Solar" (brand) /
      „Nobil GmbH" (legal: Impressum, footer, Kontakt address) applied everywhere. (AUDIT §6.6–6.10, §5.6) (2026-10-26, About H1 = variant A)
- [x] 3b.2 „Ihre Vorteile" per service: today one shared block (`tools/proto/services/shared.mjs`) with PV items on Klima,
      Wallbox, EMS, Speicher → per-service groups or a neutral company block **(U: 2 variants)**. Keep the phone accordion. (AUDIT §6.3) (2026-10-26: B „Unternehmen")
- [x] 3b.3 Self-host the 6 YouTube posters (`tools/proto/home-data.mjs` → `src/assets/images/…`, AVIF/WebP) — the Datenschutz
      already promises „Vorschaubild von unserem eigenen Server". Download needs the user's OK; pick frames without burned-in
      captions/watermarks where possible. (AUDIT §5.10, Q24)
- [x] 3b.4 Font subset: add ← → ≤ ≈ (and check – „ “ ‚ ‘ … ×) to the self-hosted Geist subset (used in „← Zurück", „≤ 1 %",
      Ratgeber arrows).
- [x] 3b.5 Owner questionnaire part 2 (Romanian .docx like the first one) — 2026-10-26, (local file), waiting for answers: Q4 roles + Meister photo, Q15 project data + 18 photos +
      Augsburg customer name, Q11/Q17 claims (75 / 85 / 80 %, 40 J. module, 18.000 €, „viermal günstiger", 80 % Wärmebedarf,
      70 % Förderung), Klima 5 J. vs 10–25 J., Q18/Q22/Q23 titles, Q28 WhatsApp number, Q29 „europäische Komponenten" + Aiko in
      the WP note, team on Über uns (Max Mustermann?), Ratgeber figures owner.
- [x] ~~3b.6 Concept deck + film refresh~~ — not needed (user 2026-10-26) (`presentation/`): new phone, no 600+, Zahlen „Sichtbar", quiz Studio, consent banner.

## Phase 3c — Product-first redesign (owner review round 2, 2026-11-17) **(U)**
Brief: `docs/BRIEF-PRODUCTS.md` (feedback, decisions, order).
- [x] 3c.1 Analysis of product/sales patterns → `docs/INSPIRATION.md` §6 (Hornbach skipped: blocks capture)
- [x] 3c.2 Layout widths: `--container` fluid 1216 → 1440 (@1920) → max 1600 px; review tool now also 1920 + 2560 (full-bleed per section → 3c.4–3c.6)
- [x] 3c.3 Scroll performance: Lenis lerp 0.2 (tail 0.5 → 0.3 s); 3D house on service pages only from 60rem (phones: SVG, no 1.2 s long task); hidden flow dashes paused
- [x] 3c.4 Product showcase — ✓ user 2026-11-17: I „Bento“ (lead product) + H „Split“ (other brands), under the hero; live on Wärmepumpe + München
- [x] 3c.5 Homepage „Unsere Top-Produkte“ + brand strip — ✓ user 2026-11-17: C „Bühne“
- [x] 3c.6 Service pages: product showcase under the hero on Wärmepumpe (+ München), Stromspeicher, Klima, PV (+ München), Notstrom — Wallbox + EMS kept (see DESIGN log 2026-11-17)
- [ ] 3c.7 Wow moments (max 1 per page)
- [ ] 3c.8 Hi-res product photos for every product shown

## Phase 4 — WordPress theme `nobil-v2`
- [x] 4.1 Local WP: Local by Flywheel site, import `_backup/nobil-local-clean.sql`, copy `wp-content` from the
      extracted `.wpress`, WP-CLI `search-replace` to local URL, confirm old site runs locally.
      *(2026-10-26: `http://nobil-local.local`, PHP 7.4.30, MySQL 8.4, WP 6.8.3 like live; offline guard — see PROGRESS)*
- [x] 4.2 Theme skeleton (PHP 7.4-safe), asset enqueue from `dist/`, menus, options page.
      *(2026-10-26: header/footer/consent as template-parts, `npm run theme`, 4 menu locations, ACF „Nobil – Einstellungen"; active in nobil-local)*
- [x] 4.3 ACF field groups (acf-json) mapped from the prototype sections; plan content migration from old fields.
      *(2026-10-26: variant B — section builder `nb_sections`, 27 layouts; project/post/options groups; plan in `docs/MIGRATION.md`)*
- [x] 4.4 Templates: front-page, service (product) with flexible-content sections, about, contact, projects, blog, single, quiz, 404.
      *(2026-10-26: 4.4a–d — every page type renders the approved prototype; text + structure diffed page by page)*
- [x] 4.5 CF7 forms styled + quiz submission; WhatsApp button; Google reviews; cookie consent integration.
      *(2026-10-26: own markup → CF7 (REST / no-JS post), mails with all quiz answers + Dachfoto, reCAPTCHA gated by consent,
      plugin assets trimmed, rating from Widget Google Reviews; Click-to-Chat kept — see MIGRATION §7)*
- [x] 4.6 Content migration (all pages, products, projects, posts) — no content loss.
      *(2026-10-26: coverage check `tools/content-coverage.py` → `docs/MIGRATION-AUDIT.md`; old home SEO text → /photovoltaik/ „ausführlich“;
      project + service titles cleaned; re-import idempotent; staging run = 5.4)*
- [x] 4.7 SEO parity: same URLs, Yoast titles/metas kept, schema (LocalBusiness, Service, FAQPage, BreadcrumbList).
      *(2026-10-26: Yoast titles/descriptions = prototype heads via the import, „… | Nobil Solar", share image, projects public under
      /project/<town>/ + 301s, schema in `inc/seo.php` — see MIGRATION §6)*
      Prep possible now (prototype): title/description per page, JSON-LD drafts, redirect list for the renamed project slugs
      (`/project/project-2/` … → `/project/<town>/`, see CONTENT.md).
- [x] 4.8 Consent in WordPress: the prototype banner (module consent) as theme partial; CF7 loads reCAPTCHA only when
      `window.nobilConsent.get().spam`; without consent show phone/E-Mail/WhatsApp instead of the submit; CleanTalk server-side.
      *(2026-10-26: audit `tools/consent-audit.mjs` — no third-party request without consent on 20 page types; CleanTalk front-end
      output removed by the theme; revoke reloads; launch steps + Datenschutz mismatches in MIGRATION §8; staging check = 5.4)*

## Phase 5 — QA & launch
- [x] 5.1 Cross-browser (Safari iOS, Chrome Android, Chrome/Firefox/Safari/Edge desktop). *(2026-10-27: emulated + installed Chrome/Firefox, `docs/QA.md`; real phones + Safari 27/Edge = user checklist)*
- [x] 5.2 Lighthouse/PageSpeed, a11y audit, broken links, forms end-to-end (mail arrives). *(2026-10-27 local, `docs/QA.md` §5.2; rerun Lighthouse + real mail delivery on staging)*
- [x] 5.3 DSGVO check: fonts local, YouTube consent, cookie banner, Impressum/Datenschutz up to date. *(2026-10-27: site side done, `docs/QA.md` §5.3; lawyer check Q24 + CleanTalk/reCAPTCHA on staging still open)*
- [ ] 5.4 Staging on IONOS (or subdomain), user acceptance **(U)**. *(runbook + release kit ready 2026-10-28: `docs/RUNBOOK.md`, `npm run release`, `tools/qa/smoke.mjs`; 2026-11-12: staging subdomain + DB + protection created, live copied onto it; 2026-11-13: theme + import + settings + checks done — open: PHP 8.2, owner acceptance)*
- [x] 5.5 Launch: full backup → upload theme → activate → cache purge → smoke test → rollback plan ready. (2026-11-20, release `ec2f114`, PHP 8.4)

## Phase 6 — Structure & functionality (later)
- [ ] Ideas backlog (prioritize with user): solar savings calculator (PLZ + consumption → kWp, savings, payback),
      interactive energy-flow configurator, project map (Bavaria/BW), city landing pages system,
      Förderung-checker, review/testimonial video hub, downloadable checklists (lead magnets), CRM/webhook for leads.
