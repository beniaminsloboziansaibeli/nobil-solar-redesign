# CLAUDE.md — Nobil Solar Redesign

> Operating manual for Claude Code on this project. Read fully at the start of every session.
> Detailed knowledge lives in `docs/` — read those files **on demand**, not all at once.
>
> **Public case-study copy:** this is the working manual as it was used on the real project. Internal docs it points to
> (CONTENT, INSPIRATION, MEDIA, PROGRESS, OPEN-QUESTIONS), the client's texts, photos and server data are not part of this repository.

## 1. Mission

Complete redesign (then rebuild) of **nobil-solar.de** — Nobil Solar GmbH, Augsburg (Bavaria + Baden-Württemberg).
Services: Photovoltaik, Stromspeicher, Wärmepumpe, Klimaanlage, Wallbox, Energiemanagement.

**Target result:** a beautiful, clear, elegant, fast website with a modern, practical design and deliberate *wow moments*
(scroll-driven animation, animated energy-flow graphics, interactive tools) — that converts visitors into
qualified leads (Beratung / Angebot / Quiz) and earns trust in the German market.

**Priority order:** 1) Visual redesign → 2) Structure/UX improvements → 3) New functionality.
Never mix phases in one task unless the user asks.

## 2. People & language

- **User / owner of this repo:** communicates in **Romanian**. Always answer in Romanian, short and concrete.
- **Website language:** **German only** (formal *Sie*). Never put Romanian/English copy on the site.
  Existing German copy is the source of truth; when new copy is needed, write natural, professional German
  and mark it in the PR/summary as `NEU – bitte prüfen`.
- Code, comments, commit messages, docs: **English**.

## 3. Sources of truth

| What | Where |
|---|---|
| Current live site (visual + content reference) | https://nobil-solar.de |
| Content inventory, data model, claims, contacts | `docs/CONTENT.md` |
| Design direction, tokens, motion rules | `docs/DESIGN.md` (built in Phase 1, **approved by user**) |
| Inspiration analysis + screenshots | `docs/INSPIRATION.md`, `docs/inspiration/screenshots/` (local only, git-ignored) |
| Media shot list & placeholder status | `docs/MEDIA.md` |
| Phases, tasks, status | `docs/ROADMAP.md` |
| WordPress data model + content migration plan | `docs/MIGRATION.md` |
| Session log / handoff | `docs/PROGRESS.md` |
| Parked questions + placeholders | `docs/OPEN-QUESTIONS.md` (add every question the user postpones) |
| Old theme (read-only reference) | `_backup/old-theme-nobil/` |
| Raw backups (never edit) | `_backup/*.sql`, `_backup/*.wpress` |

**Important:** the backup in `_backup/` contains some unfinished edits by the user that are **NOT wanted**.
Use the old theme and DB **only** to understand content, ACF data model, assets and URLs —
**never copy its CSS/JS/markup as a base**. The new design is built from scratch.

## 4. Tech context (current site)

- WordPress (de_DE), custom theme `nobil`, **ACF Pro** (options page "Theme settings", CPTs `product` + `project`,
  flexible-content product pages), Classic Editor, Contact Form 7 (+ CFDB7, reCAPTCHA, CleanTalk),
  Yoast SEO, Permalink Manager, Redirection, WP Fastest Cache, WebP Express, Click-to-Chat (WhatsApp),
  Google Reviews widget, CookieAdmin, TelSender.
- Hosting: IONOS shared, **PHP 7.4** reported by the DB host. Owner (2026-10-25): upgrade to **PHP 8.2+** after a compatibility check →
  keep all PHP **7.4-compatible** (no `match`, named args, nullsafe `?->`, enums, readonly, union types) until the switch is done.
- Previous front-end was built in Astro and ported into the WP theme (see `js/chunks/`). Ignore it.

## 5. Target architecture (decided — change only with user approval)

1. **Phase 1–3 — Static prototype first** (`prototype/`): plain HTML pages + the real CSS/JS system.
   Fast design iteration in the browser, no WordPress overhead. User approves each page here.
2. **Phase 4+ — New WordPress theme** `theme/nobil-v2/` that reuses the *same* `src/` CSS/JS.
   Installed next to the old theme → switching back is one click (zero-risk rollback).
   ACF field groups saved as JSON in `theme/nobil-v2/acf-json/` (version-controlled).
3. **URLs stay identical** to the live site (SEO). Any URL change → Redirection rule + note in `docs/CONTENT.md`.

### Front-end stack
- **CSS:** modern vanilla CSS — custom properties (design tokens), `@layer`, native nesting, `clamp()` fluid type,
  container queries. No Tailwind, no Bootstrap, no jQuery.
  Every file is imported into a layer in `src/css/main.css` (tokens → base → layout → components → sections → utilities).
- **JS:** ES modules, no framework. Libraries (vendored or npm, bundled):
  **GSAP + ScrollTrigger + SplitText** (all free), **Lenis** (smooth scroll), **Swiper** (sliders only where needed).
  Three.js / Lottie only if a specific wow moment truly needs it — ask first.
  Feature modules are lazy-loaded via `data-module="<name>"` (registry + convention in `src/js/main.js`).
- **Build:** `esbuild` (only dev dependency) — `src/` → `dist/` (minified, sourcemaps in dev). Same `dist/` used by prototype and theme.
  Runtime npm packages: `gsap` (+ ScrollTrigger, lazy per module) and `lenis` (smooth scroll) — see `docs/DESIGN.md §7h`.
- **Fonts:** self-hosted WOFF2 only (DSGVO — **never** load Google Fonts from Google's CDN).
- **Media:** AVIF/WebP with `<picture>`, explicit `width`/`height`, `loading="lazy"` below the fold,
  hero image `fetchpriority="high"`. YouTube only via click-to-load facade (`youtube-nocookie.com`, after consent).

### Repo layout
```
CLAUDE.md
docs/                 ROADMAP, PROGRESS, DESIGN, CONTENT, INSPIRATION (+ screenshots)
src/css/              tokens.css, base.css, layout.css, components/*.css, sections/*.css, utilities.css
src/js/               main.js, modules/*.js (one feature per module), animations/*.js
src/assets/           fonts/, icons/ (SVG sprite), images/ (optimized)
prototype/            index.html, photovoltaik.html, ... , styleguide.html
theme/nobil-v2/       WP theme (Phase 4+): functions.php, inc/, template-parts/, acf-json/
dist/                 build output (git-ignored for prototype; copied into theme on release)
tools/                helper scripts (wpress extractor, image optimization, screenshots)
_backup/              raw backups + old theme — READ-ONLY, git-ignored
```

## 6. Design principles (non-negotiable)

0. **Design mindset first:** work like a senior designer who designs for people — simple, practical, purposeful, never
   gimmicky or AI-looking. Full rules: `docs/DESIGN.md §0` (read before every design task) + current state in §2.

1. **Clarity before effect.** Every section answers one question for the visitor. If an animation does not
   help understanding or emotion, remove it.
2. **Premium & calm:** generous whitespace, strong typographic hierarchy, max 2 font families, restrained palette.
   Logo = `src/assets/brand/logo.svg` ("nobil." — graphite + orange dot). Orange `#EF7830` stays but is an
   **accent, not the dominant color** ("the dot = the sun") — final palette defined in `docs/DESIGN.md`.
3b. **Main references:** ekd-solar.de, senec.com, enpal.de, 1komma5.com (see `docs/INSPIRATION.md`).
   alphasol / wer-solar = minor UX ideas only. Take patterns, never copy.
3. **Design tokens only.** No hard-coded colors, font sizes, radii, shadows or durations in components —
   always `var(--token)`. New value needed → add a token in `tokens.css` and note it in `docs/DESIGN.md`.
4. **Mobile-first.** Design and check at 375, 768, 1280, 1440, 1920 px. No horizontal scroll ever.
5. **Wow moments are planned, not sprinkled:** max **1 major wow per page** + subtle micro-interactions.
   Candidate list in `docs/DESIGN.md`. Every animation:
   - only animates `transform` / `opacity` / `clip-path` (no layout thrash);
   - respects `prefers-reduced-motion` (static, fully readable fallback);
   - never hides content from crawlers / no-JS users (content is in the HTML, JS only enhances).
6. **Conversion:** one clear primary CTA per viewport (Beratung / Angebot anfragen), phone + WhatsApp always reachable,
   trust signals early (Google 4.9★, Meisterbetrieb/partners, warranties 10–25 J.; **no installation counts** — owner 2026-10-25).
7. **German trust codes:** concrete numbers, guarantees, real project photos, regional proof (Augsburg, München…),
   Impressum/Datenschutz always one click away.

## 7. Quality gates (a task is NOT done until all pass)

- [ ] Visual check in the built-in browser at **375 px and 1440 px** (screenshots), plus 768 px for layout changes.
- [ ] No console errors; `npm run build` passes.
- [ ] Accessibility: semantic HTML, one `h1` per page, logical heading order, alt texts (German),
      visible focus states, color contrast **WCAG AA**, keyboard-operable menus/accordions/sliders/forms.
- [ ] Performance budget (mobile Lighthouse target ≥ 90): JS ≤ 120 KB gz initial, CSS ≤ 60 KB gz,
      LCP image ≤ 200 KB, no layout shift from fonts/images (CLS < 0.05).
- [ ] `prefers-reduced-motion` tested for any new animation.
- [ ] Copy is German, matches `docs/CONTENT.md`, no lorem ipsum left (placeholders marked `[[TODO: …]]`).
- [ ] `docs/PROGRESS.md` updated; one focused git commit.

## 8. Workflow rules for Claude

- **Start of session:** read `docs/PROGRESS.md` (last entry) + the relevant part of `docs/ROADMAP.md`. Then state in
  2–4 lines what you will do in this session. (Shortcut: `/start`)
- **One session = one task** from the roadmap (e.g. "Hero section prototype"). Do not start the next task unasked.
- **Non-trivial tasks (> 1 file or any design decision): plan first** (plan mode), get the user's OK, then build.
- **Design decisions = user decisions.** For hero/section concepts offer **2–3 variants** (side by side in the prototype
  or as screenshots), recommend one, let the user choose. Record the choice in `docs/DESIGN.md`.
- **Small, verifiable steps:** build → screenshot → self-review against §6/§7 → fix → show user.
- **Never** touch `_backup/`, the live server, DNS, or production DB. Deploy only when the user explicitly asks.
- **Never** invent facts (prices, certifications, numbers, reviews, warranties). Use only `docs/CONTENT.md`
  or ask.
- **No real photos/videos exist yet.** Use the `media-ph` placeholder system (`docs/DESIGN.md §6b`) with the final
  aspect ratio and a `docs/MEDIA.md` ID. Never fake customer photos/testimonials with AI or stock images.
- **Don't over-engineer:** no new dependency, abstraction or file without a reason stated in one sentence.
- **End of session:** append to `docs/PROGRESS.md` (done / decisions / open questions / next step), tick the
  roadmap, commit. (Shortcut: `/handoff`)
- Keep answers in chat short; put long analyses in `docs/`.

## 9. Commands

```bash
npm install            # once
npm run dev            # build + watch, dev server → http://localhost:5173 (live reload)
npm run dev:lan        # same on :5174, open to phones on the same Wi-Fi (URL printed at start)
npm run build          # production build into dist/ + gzip size report vs. the §7 budget
npm run proto          # regenerate prototype pages from tools/proto/ (index.html + home-kombi.html share home.mjs)
npm run theme          # build + copy dist/ and src/assets/ into theme/nobil-v2/assets/ (git-ignored; run after front-end changes)
node tools/acf-fields.mjs   # regenerate theme/nobil-v2/acf-json/ (ACF field groups) — edit fields there, never in wp-admin
node tools/proto/export-wp.mjs   # prototype content → tools/wp/content.json, then (local/staging only):
                               # wp eval-file tools/wp/import-content.php tools/wp/content.json
```
- Both live in `tools/build.js` (esbuild is the only build dependency). The dev server listens on 127.0.0.1 only and serves
  just `/` → `prototype/`, `/dist/` → `dist/`, `/assets/` → `src/assets/` (never `_backup/`). Prototype HTML uses
  root-absolute URLs (`/dist/main.css`). CSS edits are hot-swapped; JS/HTML edits reload the page.
- Browser pane: `preview_start` with name `prototype` (`.claude/launch.json`).
- Console errors on `/__reload` (`ERR_INCOMPLETE_CHUNKED_ENCODING`, `ERR_CONNECTION_REFUSED`) only mean the dev server
  was restarted; the pane keeps old console messages across navigations. Not a page bug.
- Images: `tools/optimize-images.sh <max-width> <src> <dest-without-ext>` → AVIF + WebP (needs `brew install libavif webp`).
  `python3 tools/uploads-inventory.py` rebuilds `_backup/uploads/_inventory.json` (old media ↔ WP usage).
- Owner review copy: `node tools/export-review.mjs <dir> [--share]` — every page flat + relative (Claude artifact); `--share` = only JPEG/PNG/WebP (public sharing).
- Review: `node tools/review-pages.mjs [page …]` — all final pages at 375/768/1440 (+ reduced motion): errors, overflow, headings, a11y basics, dead links, LCP/CLS, bytes (needs `npm run dev`).
- Blog content: `python3 tools/blog-import.py <dir-with-saved-live-posts>` → `tools/proto/data/blog/*.json`.
- Screenshots: `node tools/screenshot-pages.mjs` (edit `OUT`/`PAGES` inside) — full-page 375/1440 via headless Chrome.
- Page copy: `python3 tools/extract-page-text.py docs/content <url> …` — German live text → Markdown per page.
- Logo kit: `node tools/logo-kit.mjs [--png icon-b-n.svg]` — SVG variants from `logo-original.svg` (+ PNG icons via headless Chrome).
- Font subset: `python3 tools/font-subset.py` rebuilds `src/assets/fonts/geist-*.woff2` from the full Geist in `presentation/fonts/` (needs
  `pip install fonttools brotli`, e.g. in a venv); `--check` lists characters on the prototype pages the subset lacks.
- Concept deck (needs `npm run dev`): `node presentation/capture.mjs [shot …]` (prototype screenshots, GPU on for the 3D house) →
  `node presentation/deck.mjs de|ro` (copy in `copy-de.mjs` / `copy-ro.mjs`) → `node presentation/render.mjs presentation/out/deck-de.html <out.pdf> [--png <dir>]`
  (pictures at 2×, text vector) · `node presentation/video.mjs` (≈ 45 s wow film, MP4). Deck fonts = full Geist (`presentation/fonts/`, OFL)
  because the site subset has no ă ș ț. Headless Chrome draws neither WebP nor JPEGs taller than 8192 px — convert first.
- E-mail signature (Outlook): `tools/email-signature/index.html` (open as a file) — generator, copies table-based HTML whose images load from
  the live theme (`…/themes/nobil-v2/assets/email/`, from `src/assets/email/` via `npm run theme` + release). Images: `tools/email-signature/render.sh`.
- Update this section if the scripts change.

Local WordPress (Phase 4+): a local copy of the old live site (Local app, PHP 7.4, offline: no mail → Mailpit, no external HTTP).
The theme is symlinked into the site (`wp-content/themes/nobil-v2` → `theme/nobil-v2/`), so PHP edits are live; asset changes need `npm run theme`.

## 10. Slash commands in this repo

- `/start` — load context, propose the session plan.
- `/handoff` — update PROGRESS + ROADMAP, commit, give the next-session prompt.
- `/review` — strict visual + a11y + performance review of the current page/section with screenshots.
