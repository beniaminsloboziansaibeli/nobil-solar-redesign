# Content migration plan — old theme `nobil` → `nobil-v2`

Task 4.3 (plan) → executed in 4.6. Nothing here is run yet.

## 1. Data model (decided 2026-10-26, user: variant B „flexible content")

| Where | Field group (acf-json, source `tools/acf-fields.mjs`) | Shape |
|---|---|---|
| Pages + service pages (CPT `product`) | `group_nb_sections` → field `nb_sections` | **Section builder:** 27 layouts = the prototype sections. Editors add, remove, reorder. |
| Projects (CPT `project`) | `group_nb_project` | Fixed fields: customer, place, quote, summary, YouTube ID + format, poster, gallery, specs, month, services, map position. |
| Ratgeber posts | `group_nb_post` | `nb_lead`, `nb_service`; body = editor, TOC + reading time computed. |
| Options „Nobil – Einstellungen" (`post_id` `nobil`) | `group_nobil_settings` | Contacts, social, rating, offer time, services list (menu + explorer), shared „Darauf können Sie sich verlassen", step/model notes, badges, partner logos. |

Rules:
- Top-level names start with `nb_` → the old fields on the same posts (`h1`, `text`, `content`, …) stay untouched.
- The old groups (DB, ACF UI) are hidden on edit screens while nobil-v2 is active (`inc/acf.php`); the old options page
  „Theme settings" is hidden from the menu. Rollback = activate `nobil`: everything is back, no data lost.
- Layouts that carry the page **H1**: `hero_home`, `hero_page`, `hero_intro`, `contact`, `projects_list`, `posts_list`,
  `quiz_full`, `article`, `thanks` (each max. 1 per page). Templates (4.4) render the first of them as H1 and fall back to the
  post title as H1 when a page has none. A page without sections shows the normal editor content.
- Images in sections = media-library IDs. Without a photo yet: `media_id` (docs/MEDIA.md placeholder ID).

### Layout catalogue

| Layout | Prototype section | Used on |
|---|---|---|
| `hero_home` | Home hero (film + 5 tiles) | Home |
| `hero_page` (style photo/light) | `svc-hero` (photo) / `about-hero` (light) + facts | Services, Über uns |
| `hero_intro` | plain H1 + lead | any |
| `services_explorer` | Leistungen · house explorer (3D) | Home |
| `energy_flow` (scene pv/battery/heat/climate/charge/hub) | Energiefluss + stops | Services |
| `reasons` | Gründe (numbered) | Services |
| `local` | Vor Ort (map + customer voice) | PV München, WP München |
| `steps` | So arbeiten wir / Ablauf | Home, Services |
| `products` | Produkte · Modellreihe (line-up D) | Services |
| `benefits` (company / own) | Vorteile (variant B „Unternehmen" = options) | Services |
| `customers` | Kundenstimmen (video stories) | Home, Services, Über uns |
| `region` | Region map Bayern & BW | Home |
| `figures` (visual / plinths) | Zahlen B „Sichtbar" | Home |
| `quiz_inline` / `quiz_full` | Systemberechnung steps 1–3 / /quiz/ | Home, Services / Quiz |
| `faq` | FAQ & Kontakt | Home, Services |
| `statement` | Unser Ziel + Lösungen | Über uns |
| `team` (row / stage) | Unser Team | Über uns |
| `quality` | Qualität & Partner | Über uns |
| `contact` | contact-top (ways, form, address) | Kontakt |
| `contact_closing` | Anfrage (text, address, contact panel) | Über uns |
| `projects_list` / `posts_list` | Projekte top + map + list / Ratgeber list | Projekte / Ratgeber |
| `text` / `article` | free text (H2) / legal page with H1 + TOC | any / Impressum, Datenschutz |
| `thanks` | Vielen Dank | /vielen-dank/ |
| `closing` | closing CTA | any |

## 2. Source of the content

**The prototype is the source** (`tools/proto/**`, `tools/proto/data/**`): its copy is the approved, cleaned version
(checked against `docs/CONTENT.md`, owner answers, audit fixes). The old ACF values contain outdated claims (600+ Anlagen,
old phone numbers, Cyrillic „А", PV texts on other service pages) and the unwanted backup edits → used **only to cross-check**
and for things the prototype does not have (Yoast titles/metas stay in Yoast, untouched).

4.6 migration = a WP-CLI script fed by a JSON export of the prototype data, idempotent (re-run overwrites `nb_*` only),
run on nobil-local first, then on staging (5.4). **Exists since 4.4b** (service pages, projects, shared options):
`node tools/proto/export-wp.mjs` → `tools/wp/content.json` (git-ignored) → `wp eval-file tools/wp/import-content.php tools/wp/content.json`
(refuses `production` unless the extra argument `launch` is given — launch day, after the backup, docs/RUNBOOK.md; without SSH: `tools/wp/import-runner.php`; images uploaded once, meta `_nobil_src`; projects matched by the old field `author`). Since 4.4d it covers
all 17 pages, the 6 projects, the 8 Ratgeber posts and the options. **Posts:** the cleaned body (tools/proto/data/blog) replaces
`post_content`; the previous content is kept once in the meta `_nobil_old_content` — on a rollback the old theme shows the cleaned
text (no AI pictures). 4.6 = run it on staging + check the leftovers (Yoast titles, redirects 4.7, owner answers Q15).

**4.6 (2026-10-26) — no content loss:** `python3 tools/content-coverage.py [base] --md docs/MIGRATION-AUDIT.md` compares every
live text block (`docs/content/*.md`) with the new pages (same page → other page = „moved" → „dropped", sorted by reason).
Result on nobil-local: blogs 1–3 % dropped (CTA lines only), service pages 15–36 %, Über uns 33 %, Datenschutz 74 % (new draft).
Spot-checked: the „Check" lists are mostly copy that the approved prototype rephrased (Klima models, KfW „bis zu 70 %", Wallbox
specs) or dropped on purpose in phases 1–3 (old shared blocks, unverified history/claims, 3-step texts replaced by „So arbeiten wir").
The one real gap — the long SEO text of the old home page (≈ 1000 words: PV in Augsburg, Verschattung, Notstrom, Monitoring,
Speicher, Wallbox, Heizen, Wartung, Stadtteile) — now lives on `/photovoltaik/` as the folded section `detail` „Photovoltaik in
Augsburg – ausführlich" (user 2026-10-26; body verbatim, title + intro NEU). Project titles „Project 1…6" → „PV-Anlage in <Ort>",
Cyrillic „А" removed from the service titles (both in the import; URLs unchanged until 4.7).

## 3. Page → sections (default composition = approved prototype order)

| URL | Post | Sections |
|---|---|---|
| `/` | page (front) | hero_home · services_explorer · steps · customers · region · figures · quiz_inline · faq |
| `/photovoltaik/`, `/stromspeicher/`, `/warmepumpen/`, `/klimaange/`, `/wallbox/`, `/energiemanagement/` | product | hero_page(photo) · energy_flow · reasons* · steps · products · benefits(company) · customers · quiz_inline · (detail: PV only) · faq |
| `/photovoltaik-munchen/`, `/muenchen-waermepumpen/` | product | as above + local after reasons; customers starts with the local customer |
| `/uber-uns/` | page | hero_page(light) · statement · team · quality · customers · contact_closing |
| `/kontakt/` | page | contact (ways + form, „Nobil Solar in Augsburg“ map via `map`) |
| `/projects/` | page | projects_list · closing |
| `/blog/` | page | posts_list |
| `/quiz/` | page | quiz_full |
| `/vielen-dank/` | page | thanks |
| `/impressum/`, `/datenschutzerklarung/` | page | article (Datenschutz = new draft, lawyer check open) |

\* only where the prototype page has „Gründe".

## 4. Old field → new field (cross-check map)

| Old (group · field) | New |
|---|---|
| Theme settings · `phone`, `email`, `time`, `adress`/`adress_url`, `facebook`/`instagram`/`youtube`, `copyright` | options `phone`, `email`, `hours`, `street`+`city`/`maps_url`, social URLs; © is generated. `adress2` (Austraße), `tiktok`, old numbers: **dropped** (owner 2026-10-25). |
| Theme settings · `logos` (footer) | options `badges` |
| Product · `h1_title`/`h1`, `text`, `hero_image`, `link` | `hero_page` title, lead, image, button |
| Product · `bage`, `mini_text`, `image` (cards) | options `services` (kpi, image) |
| Product · flexible `content`: `3_colums`, `cards_grid_bg`, `big_listing` | `reasons` |
| Product · `catalog`, `product_grid`, `product_solutions`, `colums` | `products` |
| Product · `faq` | `faq` |
| Product · `logos` | options `partners` |
| Product · `banner`, `orange_block`, `block_with_form` | `closing` / `quiz_inline` |
| Product · `projects` | `customers` |
| Product · `text_with_image`, `small_text_with_image`, `image_left`, `text_with_bg`, `banner_with_some_text`, `listing_with_image`, `small_listing`, `items_with_background`, `image_checklist`, `benefits_strip` | no 1:1 layout — their copy is already in the prototype sections (energy_flow, reasons, products, benefits); otherwise `text` |
| Home · hero (`h1`, `sub_title`, `text`, `link`, `youtube_link`) | `hero_home` |
| Home · `items` / `products` / `quiz` / `items_listing` / `title_warum_copy` … | services_explorer (options), quiz_inline, steps, figures |
| Abou Us · `h1`, `text`, `image` · `title_textbox`/`text_textbox` · `counter` · `items_team` · `image_partners` · `title_form`/`text_form` | `hero_page` (+facts) · `statement` · `hero_page.facts` · `team` · options `partners` · `contact_closing` |
| Abou Us · `items_counter` (year slider), `team_grid` (videos), CEO block, map banner | **dropped** in the approved design (CEO/year texts unverified — OPEN-QUESTIONS) |
| Contact Us · `h1`, `map` (Google embed) | `contact` (no Google embed — DSGVO, own map) |
| Project · `text`, `author`, `place`, `data[]` (`image`, `youtube_link`) | `nb_quote`, `nb_customer`, `nb_place`, `nb_youtube` + `nb_poster`/`nb_gallery` |
| Photovoltaik & Solaranlage (template `photovoltaik-augsburg.php`) | not migrated (`/photovoltaik-augsburg/` is 404 live, user 2026-10-05) |

## 5. Media

- Prototype images (`src/assets/images/**`, AVIF + WebP) → media library (upload the full-size WebP; WP 6.8 makes the sizes,
  AVIF/WebP delivery decided in 4.4). Alt texts from the prototype.
- Testimonial posters (`images/testimonials/*`) → `nb_poster` of each project.
- Videos: home hero MP4 + poster → `hero_home`; customer videos stay YouTube (click-to-load).
- The old uploads stay where they are (old theme + rollback).

## 6. Slugs, redirects, SEO (4.7, done 2026-10-26)

- Project slugs → towns with a 301 each in Redirection (group „Weiterleitungen", title „nobil-v2: Projekt-URL (4.7)"), Permalink
  Manager URIs updated, WordPress keeps `_wp_old_slug` too: `photovoltaik-sonnenenergie-fur-ihr-zuhause-von-nobil-solar` → `bobingen`,
  `project-2` → `augsburg`, `project-3` → `sachsen`, `project-3-2` → `bergkirchen`, `project-3-2-2` → `muenchen`, `project-3-2-2-2` →
  `lehrberg`. Projects are public while nobil-v2 is active (`register_post_type_args`; ACF keeps public = false for the old theme)
  → in the Yoast sitemap. All other URLs stay identical.
- Yoast fields per page/post/project = the prototype `<head>` (title, description, noindex for /vielen-dank/), written by the import
  (`seo` in content.json). Globals: separator „|", WordPress site title „Nobil Solar" (= %%sitename%%; was „Nobil"), company „Nobil
  Solar" + logo (`icons/app/icon-512.png`), default share image `images/og/nobil-solar.jpg` (1200×630 from the PV house photo).
  Outside production Yoast does not rebuild its indexables itself → the import rebuilds the touched ones.
- Schema (`theme/nobil-v2/inc/seo.php`): Organization + HomeAndConstructionBusiness (address, phone, e-mail, hours, Bayern/BW, social,
  geo + Google rating 4,9 / 30 from Widget Google Reviews — user 2026-10-26), Service on every service page, FAQPage on pages with an
  FAQ section, BreadcrumbList = the visible breadcrumbs.
- **Launch:** run the import on staging/live once (writes the same Yoast fields + redirects); check Search Console after the switch.

## 7. Forms, spam protection, plugins (4.5)
- **Forms = Contact Form 7, defined by the theme** (`theme/nobil-v2/inc/forms.php`): `nobil-kontakt`, `nobil-kontakt-nachricht`,
  `nobil-systemberechnung`. Created automatically on theme switch when missing; after editing the definitions run
  `wp eval 'nobil_cf7_sync( true );'` (overwrites fields, mails, messages of these three forms). Our markup stays the prototype's;
  CF7 only validates, mails, stores (CFDB7 „Anfragen"). The old forms (Orange form, Contact Us, Popup …) stay untouched — unused by nobil-v2.
- Mails: office (from „Nobil – Einstellungen" → E-Mail at sync time, sender `wordpress@<host>`) with all answers, Dachfoto as
  attachment, UTM parameters of the page, page + time; Systemberechnung also sends a confirmation to the customer (when an
  e-mail was given). The old quiz handler (`mail.php`, own uploads folder + log) is replaced; GCLID is no longer collected (user 2026-10-26).
- **Launch:** move the reCAPTCHA v3 keys from the old plugin „CF7 Simple reCAPTCHA" (`cf7sr`, keep it deactivated) into
  CF7 → Integration → reCAPTCHA. With keys the forms show the submit only after consent („Spamschutz"), otherwise
  „Zustimmen und senden" + Telefon / E-Mail / WhatsApp. Check TelSender (Telegram) still fires for the three new forms. CleanTalk as before.
- „Spam Protect for Contact Form 7" (spam blocker): no block lists configured anywhere, and with empty lists it rejects an empty
  optional e-mail — its checks are unhooked while nobil-v2 is active (`inc/plugins.php`); can be deactivated at launch.
- Front-end plugin assets off with nobil-v2: CF7 JS/CSS, CF7 reCAPTCHA script, spam blocker, Widget Google Reviews, jQuery Migrate.
  Kept: Click-to-Chat button (+ jQuery), user 2026-10-26; on phones resized/hidden under the consent banner by `src/css/components/whatsapp.css`.
- Google rating = Widget Google Reviews' stored place rating (refreshed server-side by the plugin); the „Google-Bewertung" field
  in „Nobil – Einstellungen" is only the fallback.

## 8. Consent, third parties, Datenschutz (4.8, 2026-10-26)

**Update 2026-12-04 (Google Ads, `docs/ADS.md`):** optional „Marketing – Google Ads“ (consent key `ads`) appears only when an Ads ID
is set under Nobil → Tracking; then a stored choice without `ads` is asked again. Module `analytics` configures the Ads tag only with
that consent (Consent Mode Basic), deletes `_gcl_*` on withdrawal. Click-to-Chat has its own GA click event — turn it off if WhatsApp
clicks count twice.

**Audit** — `node tools/consent-audit.mjs [path …]` (headless Chrome, `BASE=` defaults to http://nobil-local.local; rerun on
staging 5.4 and after launch). 20 page types (home, 6 service pages, 2 München pages, Über uns, Kontakt, Danke, Projekte, project,
Ratgeber, article, Quiz, Impressum, Datenschutz, 404), each without a choice and after „Alle akzeptieren" + a focused form field;
CF7 had a temporary fake reCAPTCHA key for the run (removed afterwards, as in 4.5).

| What | Without consent | With consent („Spamschutz") | Notes |
|---|---|---|---|
| Requests to other hosts, all 20 pages | none | `google.com/recaptcha/api.js` + `gstatic.com/recaptcha/…` — only on pages with a form and only once a form field gets focus | no fonts, maps, analytics, social, CDN |
| Cookies | none | none set by the site (Google's own cookies may follow with real keys — check on staging) | |
| Browser storage | none (banner open) | `localStorage nobil-consent` (choice, 12 months); `sessionStorage nobil-quiz` only after using the inline quiz | as in Datenschutz §5 |
| YouTube (customer videos) | poster from our server, link to YouTube | same | click → youtube-nocookie.com iframe; then YouTube also loads fonts.gstatic.com, googlevideo, i.ytimg, google.com/js/th, jnn-pa.googleapis.com |
| Google Maps | link only („Route planen") | same | no embed anywhere |
| Click-to-Chat (WhatsApp button) | no request on load or hover; `wa.me` only on click | same | plugin has a GA4/GTM click event configured — no tag on the site, so it does nothing; turn off in its settings at launch |
| Google rating | text from Widget Google Reviews' stored data | same | plugin refreshes server-side (no visitor data) |
| Fonts | self-hosted Geist | same | |
| Footer „Cookie-Einstellungen" | opens the dialog (state = saved choice) | same | 375 + 1440 checked |
| Revoking after reCAPTCHA was loaded | – | page reloads → script gone, form shows „Zustimmen und senden" + Telefon / E-Mail / WhatsApp again | `saveConsent()` in module consent (user 2026-10-26) |
| 404 page | only the expected „404" console entry for the page itself | same | |

**Plugins on live that matter here** (`active_plugins` in the live DB dump; locally deactivated by the offline setup):
- **CleanTalk** — live settings: bot detector on (loads `fd.cleantalk.org/ct-bot-detector-wrapper.js`), pixel auto, cookies auto,
  SpamFireWall on, store visited URLs on. While nobil-v2 is active the theme removes all its front-end output (scripts, styles,
  pixel, inline JS — `inc/plugins.php`, user 2026-10-26); the server-side CF7 check and the SpamFireWall stay. Its PHP cookies are set
  before the theme loads → settings at launch. Not testable locally (stays deactivated) → staging.
- **TelSender** — configured with a Telegram bot + chat: copies form submissions into a Telegram chat. Not in the Datenschutz.
- **Advanced Google reCAPTCHA** — only on wp-login (staff), not on visitor pages. **Site Kit** — Search Console only, no front-end tag.
- **CookieAdmin** — banner + scripts removed while nobil-v2 is active (4.2); its banner returns with the old theme (rollback).

**Launch steps (5.4 staging → 5.5)**
1. CleanTalk → Settings: „Bot detector" off, „Pixel" off, „Set cookies" off (no cookies), keep SpamFireWall + contact-form check;
   run `tools/consent-audit.mjs` on staging: no `cleantalk.org` request, no `apbct`/`ct_` cookies; send a test enquiry (not blocked).
2. reCAPTCHA keys into CF7 → Integration (MIGRATION §7); rerun the audit: Google only after consent + focus; revoke reloads.
3. Click-to-Chat → Other settings: Google Analytics / GTM events off (nothing to report to).
4. TelSender: owner decides — keep (then the Datenschutz needs a Telegram section) or deactivate.
5. Rerun the audit on the live domain after the switch.
6. Einstellungen → Allgemein → Zeitzone **Berlin** (live is UTC: „Gesendet am" in the mails and CFDB7 dates are 1–2 h behind) — 5.2.
7. HTTPS + HTTP/2 + cache headers for uploads/theme assets (WP Fastest Cache / `.htaccess`), Einstellungen → Lesen: indexing on (staging stays
   noindex); rerun `tools/qa/lighthouse.sh` with `BASE=` on staging (local: best practices 79 / SEO 66 only because of these).
9. **Launch guard** (theme, `nobil_show_drafts()`): open content — „[[TODO …]]“ in project data / team roles, empty project
   descriptions and galleries, „Hersteller · Modell“, the MEDIA.md id on photo placeholders — shows on local and staging, and is
   left out on the live site (WordPress environment type „production“ = the default). Staging: `define( 'WP_ENVIRONMENT_TYPE',
   'staging' );` in wp-config.php so the owners see what is still open; live: leave it unset. **Not guarded (launch blocker):** the
   two `[[TODO]]` in the Datenschutz (CleanTalk address/transfer basis, Löschfrist) — the lawyer fills them (Q24).
10. **Headers Security Advanced & HSTS WP** → Permissions-Policy field: `autoplay=()` → `autoplay=(self "https://www.youtube-nocookie.com")`
    and `encrypted-media=()` → `encrypted-media=(self "https://www.youtube-nocookie.com")`, save (the plugin rewrites `.htaccess`).
    Without it YouTube stays paused after the facade click in Chrome/Edge (QA.md „PHP 8.2"). Check: `curl -sI https://<host>/ | grep -i permissions-policy`.
11. PHP 8.2 (owner plan): switch on staging first, click through wp-admin, then live (tested locally — QA.md „PHP 8.2"; rollback = 7.4 in the IONOS panel).
8. Mail: re-sync the forms on the live host (`wp eval 'nobil_cf7_sync( true );'` → sender `wordpress@example.com`), send one
   real enquiry + one Systemberechnung with photo; check delivery and SPF/DKIM (WP Mail SMTP).

**Datenschutz (`docs/content/datenschutzerklarung-neu.md` → /datenschutzerklarung/) vs. what the site does — NEU – bitte prüfen**
(lawyer check Q24; no legal text written here):
- **TelSender / Telegram** (if kept): enquiries are forwarded to a Telegram chat (Telegram, third country) — not mentioned.
- **CleanTalk** §7: text says form data is checked on submit. With SpamFireWall on, every page view's IP is checked against
  CleanTalk's list (local copy on our server, list updates from CleanTalk) and visited URLs can be sent with a form — wording to check;
  provider address + transfer basis still `[[TODO]]`.
- ~~**Mail content** §6~~ → added to the draft in 5.3 (page, time, UTM parameters; confirmation mail to the customer).
- **Speicherung** §6: Dachfoto as file → added in 5.3. Still open: the promised Löschfrist (`[[TODO]]`) has no mechanism yet —
  CFDB7 keeps entries until someone deletes them (owner: manual deletion routine or a cleanup job; Q30).
- ~~**WhatsApp** §6~~ → button + „Teilen“ links under Ratgeber articles added in 5.3.
- **YouTube** §8: after the click YouTube also contacts other Google hosts (fonts.gstatic.com, googlevideo.com, i.ytimg.com,
  googleapis.com) — text names youtube-nocookie.com and Google as provider; probably enough, lawyer to confirm.
- **Google reCAPTCHA** §7: matches (consent only, revocable, reload on revoke). Banner text, dialog and „Zustimmen und senden" unchanged.
- **Google-Bewertung** §8: matches for visitors; the plugin itself calls Google from our server to refresh the rating (no visitor data).
