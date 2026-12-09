# QA (Phase 5)

5.1 cross-browser below; 5.2 Lighthouse / accessibility / links / forms further down.

## 5.1 Cross-browser

Date: 2026-10-27 · Target: WordPress site `http://nobil-local.local` (theme nobil-v2). The prototype shares the same
`dist/` CSS/JS, so every result applies to it too.
Scripts: `tools/qa/pages.mjs` (pages) and `tools/qa/interactions.mjs` (interactions). Playwright runs
outside the repo (see the script headers). Reduced motion and keyboard were checked with one-off probes, and the results are in the tables below.

## Engines

| Column | Engine / browser | How |
|---|---|---|
| Chrome desktop | **Google Chrome 156** (installed) + Chromium 141 | Playwright, `channel: chrome` |
| Chrome Android | Chromium 141, Pixel 7 emulation (412×839, touch, mobile UA) | Playwright device |
| Firefox desktop / phone width | **Firefox 156** (installed, WebDriver BiDi) + Firefox 142 | Playwright |
| Safari desktop | WebKit 26.0 (= Safari 26 engine) | Playwright |
| Safari iOS / iPadOS | WebKit 26.0, iPhone 14 (390×664) / iPad gen 7 (810×1080) emulation, touch | Playwright device |
| Edge | **not tested separately**: Edge uses the same Chromium engine as Chrome. Not installed on this Mac | — |

## Pages: 20 page types × 15 configs = 300 loads

Pages: Home, 6 service pages, PV München, WP München, Über uns, Kontakt, Vielen Dank, Projekte, Projekt, Ratgeber,
Artikel, Systemberechnung (/quiz/), Impressum, Datenschutz, 404.
Each load checked: console errors, page exceptions, failed requests / HTTP ≥ 400, horizontal overflow, `[data-reveal]` still
hidden after scrolling, Geist actually loaded (font faces), body font = Geist, exactly one `h1`.

| Config | Width | Result |
|---|---|---|
| Chrome 156 | 1440 / 375 (touch) | ✓ 20/20 |
| Chromium | 1440 / 768 (touch) / Pixel 7 | ✓ 20/20 each |
| Firefox 156 | 1440 / 375 | ✓ 20/20 each |
| Firefox 142 | 1440 / 768 / 375 / 375 + reduced motion | ✓ 20/20 each |
| WebKit | 1440 / iPad / iPhone 14 / iPhone 14 + reduced motion | ✓ 20/20 each |

The only console line is on the 404 page: the browser logs its own 404 status (correct).

## Interactions: 10 configs × 11 checks

✓ = passed. Forms really sent (CF7 → Mailpit: enquiry, Systemberechnung and the customer confirmation arrived for every config).

| Check | Chrome 156 · 1440 | Chromium 1440 | Chrome Android | Firefox 156 · 1440 | Firefox 156 · 375 | Firefox 142 · 1440 | Firefox 142 · 375 | Safari 1440 | Safari iPhone | Safari iPad |
|---|---|---|---|---|---|---|---|---|---|---|
| Consent banner → „Nur notwendige“, stays gone after reload | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Footer „Cookie-Einstellungen“ → dialog with saved state, Esc closes | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Mega menu (desktop) / drawer (phone, tablet) open + close | ✓ mega | ✓ mega | ✓ drawer | ✓ mega | ✓ drawer | ✓ mega | ✓ drawer | ✓ mega | ✓ drawer | ✓ drawer |
| WhatsApp button hidden over the hero, visible below | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Energy flow (PV wow): scenes change on scroll, 3D canvas present | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| FAQ accordion opens with content | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Customer switcher (aria-pressed) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| YouTube facade → youtube-nocookie iframe with size | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Inline quiz step 1 → 2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Kontakt form sent → /vielen-dank/ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| /quiz/ 5 steps sent → /vielen-dank/ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Console errors during all of it | none | none | none | none | none | none | none | none | none | none |

Energy flow reports 3 distinct scenes out of 4 stops in every engine (two stops share the same flows). This is by design and the same everywhere.

**Reduced motion** (Home + PV, iPhone/WebKit, Firefox 1440, Chrome Android): hero film does not autoplay, no animation
running after the fix below. Energy flow still changes state (instantly). Every reveal is visible.
Scroll-driven CSS animations (`animation-timeline`) run in Chrome and Safari. Firefox 156 does not support them, so it shows the static end state; every use is behind `@supports`.

**Keyboard** (PV, 1440): Tab reaches „Leistungen“, Enter opens the mega menu, the next Tab lands inside it, Esc closes it and focus
returns to the toggle. The focus ring is 3 px solid. A summary opens with Enter. All of this passed in Chrome, Firefox and Safari. Safari by default skips buttons and links with plain Tab
(macOS setting, Option+Tab). That is browser behaviour, not a site bug.

## Bugs found and fixed

1. **Safari: quiz question overlapped its hint** (inline quiz on every service page + /quiz/). Safari ignores
   `float` on `<legend>`, so the question stayed outside the step grid and the hint's negative margin pulled it up into the heading.
   Fix: `src/css/sections/quiz-inline.css`: no float trick, the legend carries the step gap itself as `margin-bottom`. Spacing is
   now identical in WebKit, Firefox and Chromium (measured: question → hint 8 px, question → field 24 px).
   Before / after: screenshots kept in the private repo (they show real customers)
2. **Reduced motion: a paving slab in the house illustration still animated** (Home, Chrome + Safari). A global `.slab`
   rule from the temporary direction file `direction-ab.css` matched the SVG polygon `.slab` in the house art and animated it
   on scroll (scaleY + opacity), even under `prefers-reduced-motion`. Fix: scoped to `.trust-plinths .slab`.
   Before / after: screenshots kept in the private repo (they show real customers)

## Not covered here: user check on real devices (≈ 10 min)

Emulation does not cover: the iOS address bar collapsing (`svh`), the on-screen keyboard over form fields, momentum scrolling,
real touch latency, the installed Safari 27 (Safari automation needs `safaridriver --enable` with an admin password) and Edge.
Prototype on the phone: `npm run dev:lan` (WordPress local is not reachable from the network). Then:

- [ ] iPhone Safari + Android Chrome: Home: hero film, 3D house tap points, scroll to the end (no sideways scroll).
- [ ] Menu: open, Leistungen, close. Consent banner: „Nur notwendige“, then footer „Cookie-Einstellungen“.
- [ ] Photovoltaik: energy-flow section scroll, FAQ, customer video tap.
- [ ] /quiz/: tap through all steps, fill the last step: the keyboard must not cover the field or the button.
- [ ] Rotate the phone once on Home and PV (landscape).
- [ ] Repeat on staging (5.4) with `SEND=0 node tools/qa/interactions.mjs` + a short look in real Safari 27 and Edge.

---

### Live after launch (2026-11-20, https://nobil-solar.de, Lighthouse 12.8.2, PHP 8.4, WP Fastest Cache on)
Scores = performance / accessibility / best practices / SEO.

| Page | Mobile | LCP mobile | Desktop |
|---|---|---|---|
| / | 88/100/100/100 | 2.3 s (hero video) | 99/100/100/100 |
| /photovoltaik/ | 96/100/100/100 | 2.2 s | 100/100/100/100 |
| /warmepumpen/ | 87/97/100/100 | 2.7 s (hero image) | 99/96/100/100 |
| /stromspeicher/ | 97/100/100/100 | 2.0 s | 99/100/100/100 |
| /kontakt/ | 87/100/100/100 | 3.3 s (consent text) | 100/100/100/100 |
| /quiz/ | 86/100/100/100 | 3.5 s (consent text) | 98/100/100/100 |
| /projects/ | 81/100/100/100 | 4.6 s (consent text) | 98/100/100/100 |
| /project/bobingen/ | 84/100/100/100 | 3.9 s (consent text) | 96/100/100/100 |
| /blog/ | 92/100/100/100 | 2.9 s | 98/100/100/100 |
| /blog/photovoltaik-mit-oder-ohne-speicher/ | 97/100/100/100 | 2.1 s | 97/100/100/100 |
| /uber-uns/ | 89/100/100/100 | 2.9 s | 100/100/100/100 |
| /photovoltaik-munchen/ | 95/100/100/100 | 2.4 s | 96/100/100/100 |

CLS ≤ 0.025 and TBT ≤ 20 ms everywhere. Mobile target ≥ 90 missed on 7 of 12 pages. Causes: (1) the consent banner is `hidden` in the
HTML and shown by JS, so on pages with a text-only first screen its paragraph becomes the LCP element (render delay 1.7–3.5 s) — theme fix;
(2) IONOS serves HTTP/1.1 only (no HTTP/2, Lighthouse „uses-http2“) and TTFB was 0.8–1.9 s in the runs (≈ 0.35–0.5 s from cache by curl) — host.

**After the consent fix (2026-11-20, commit `6f971db`, shipped as release `8713dd0` = live `ec2f114` + this fix only):** the banner is
unhidden by an inline script with the first paint, so its text no longer arrives late. Mobile performance now: / 91–94, /photovoltaik/ 96,
/warmepumpen/ 93, /stromspeicher/ 96, /kontakt/ 88–95, /quiz/ 90, /projects/ 90, /project/bobingen/ 93, /blog/ 95, Ratgeber article 91,
/uber-uns/ 95, /photovoltaik-munchen/ 93 → **all ≥ 90** (variation between runs ± 5; one Home run at 48 with TBT 6.3 s = local CPU spike,
two reruns 91 / 94). Desktop 92–100. Remaining limits: IONOS HTTP/1.1 only, TTFB 0.8–1.5 s in the runs.

## 5.2 Lighthouse, accessibility, links, forms

Date: 2026-10-27 · Target: nobil-local (WordPress). Scripts in `tools/qa/`: `lighthouse.sh`, `axe.mjs`, `links.mjs`; forms were tested with
one-off probes, and the results are in the forms table below.

### Lighthouse (12.8, installed Chrome, mobile = Moto G emulation + slow 4G, desktop preset)

Scores: performance / accessibility / best practices / SEO.

| Page | Mobile | LCP mobile | Desktop |
|---|---|---|---|
| Home | 94–96 / 100 / 79 / 66 | 2.6–2.9 s (hero poster) | 100 / 100 |
| Photovoltaik | 94 / 100 | 2.6 s | 100 / 100 |
| Wärmepumpen | 97 / **96** | 2.2 s | 100 / 96 |
| Stromspeicher | 96 / 100 | 2.3 s | 100 / 100 |
| Kontakt | 96 / 100 | 2.4 s | 100 / 100 |
| Systemberechnung | 96 / 100 | 2.5 s | 100 / 100 |
| Projekte | 92–93 / 100 | 3.1 s (consent text) | 100 / 100 |
| Projekt Bobingen | 88 → **94** / 100 | 3.6 → 2.9 s | 100 / 100 |
| Ratgeber | 98 / 100 | 2.1 s | 100 / 100 |
| Artikel | 96 / 100 | 2.3 s | 100 / 100 |
| Über uns | 95 / 100 | 2.6 s | 100 / 100 |
| PV München | 94 / 100 | 2.7 s | 100 / 100 |

CLS ≤ 0.025 everywhere, TBT ≤ 10 ms. Budget met: initial JS 1.4 KB gz, CSS 43 KB gz.
**Local only, re-check on staging:**
- Best practices 79 = plain HTTP. HTTP/1.1, no cache headers on uploads and SEO 66 = the local site is `noindex` (Settings → Lesen).
  On IONOS: HTTPS, HTTP/2, cache headers (WP Fastest Cache / `.htaccess`), indexing on.
- Projekte LCP = the consent banner text: it appears only after the JS module has loaded. It shows only on a visitor's first visit.

### Accessibility (axe-core 4.10, WCAG 2.0–2.2 A/AA + best practice)

20 page types at 375 and 1440 (reduced motion) + open states: consent dialog, drawer, mega menu, quiz step 2,
Kontakt with server errors.
After the fixes: **no WCAG violation**. Remaining (best practice, moderate, accepted): `<aside>` blocks inside `<main>` / sections
(contact panel, mega menu aside, project sheet, article aside) count as „nested complementary landmarks“. The HTML is valid, and
changing them to `<div>` would remove semantics without a real gain.
Keyboard (5.1): menu, mega menu, accordions, forms work in Chrome, Firefox and Safari.

**Open design question:** on Wärmepumpe (energy flow „1 kWh Strom + Umweltwärme …“), the rows not reached yet are shown
at 12 % opacity as a preview. Lighthouse counts their labels as low contrast (accessibility 96).

### Links (crawler, all 31 pages from the sitemap + every link on them)

- Internal: **no broken link, asset or #anchor**; no redirect chains.
- Fixed: Datenschutz contained a link `https://“` (the generator turned the text „https://“ into a link). The
  `/category/uncategorized/` archive printed every post with its own H1 and the English title „Uncategorized Archives“.
- **External, dead in the blog posts (from the live posts; confirmed in a real browser) → replaced 2026-10-27 (user), 17 links in 5 posts,
  every new target checked in Chrome (200):**

| Dead link | Replaced by | In |
|---|---|---|
| umweltbundesamt.de/themen/luft/emissionsquellen/f-gase | UBA „FAQs zur F-Gas-Verordnung“ | Wärmepumpe Funktionsweise |
| bundesnetzagentur.de/…/Photovoltaik/start.html | Bundesnetzagentur „EEG-Förderung und -Fördersätze“ | PV Förderung 2026, PV Fehler, PV mit/ohne Speicher |
| gesetze-im-internet.de/eeg_2023/ | gesetze-im-internet.de/eeg_2014/ (= EEG 2023, official path) | PV Förderung 2026 |
| kfw.de/…/Privatpersonen/…/Erneuerbare-Energien-Standard-(270)/ | KfW „Erneuerbare Energien – Standard (270)“ (new path) | PV Förderung 2026 |
| kfw.de/…/Bundesförderung-…-Kredit-(295-296-297-298)/ | KfW „Energieeffizienz in der Wirtschaft (295)“ | PV Förderung 2026 |
| bafa.de/…/Foerderatlas/foerderatlas_node.html | BAFA „Energie“ overview. The Förderatlas no longer exists, so the link text is now „Förderübersicht des BAFA“ / „BAFA – Förderprogramme Energie“ (**NEU – bitte prüfen**) | PV Förderung 2026, PV Fehler |
| verbraucherzentrale.de/energie | verbraucherzentrale-energieberatung.de | Gasheizung umrüsten |

  bafa.de answers 400 to scripts (link checker) but 200 in a browser.

### Forms end to end (Contact Form 7 → Mailpit + CFDB7 „Anfragen“)

| Case | Result |
|---|---|
| Kontakt, all fields | ✓ mail to office (Reply-To = customer), stored, → /vielen-dank/ |
| Kontakt **without e-mail** (optional field) | ✗ → ✓ **was rejected** („Bitte prüfen Sie die markierten Felder“): the spam-blocker unhook from 4.5 was lost in 4.7. Restored |
| Kontakt without consent | ✓ not sent, „Bitte stimmen Sie der Verarbeitung Ihrer Daten zu.“ |
| Kontakt, empty submit | ✓ browser stops it (name, tel, consent required) |
| Kontakt, invalid phone / e-mail (server check) | ✓ not sent. **New:** CF7's reason under each field („Bitte geben Sie eine gültige Telefonnummer an.“), linked via `aria-describedby`; before, only the general message and the red border |
| /quiz/ all 6 interests + Dachfoto + comment | ✓ mail with every answer per product, photo attached (84 KB), customer confirmation, stored |
| Inline quiz (service page) → /quiz/ → send | ✓ (5.1, all browsers) |
| Mail time | ✗ → ✓ WordPress time zone was UTC (also on live) → „Gesendet am“ 1 h behind. Local: Europe/Berlin; **launch step** |

Mail sender locally `wordpress@nobil-local.local`. On the live domain the theme sync sets `wordpress@example.com`. Check the sender's SPF/DKIM on staging (WP Mail SMTP is installed).
Before/after: screenshots kept in the private repo (they show real customers)

### Fixed in 5.2

1. Forms without e-mail were rejected (regression from 4.7) → `theme/nobil-v2/inc/plugins.php`.
2. jQuery render-blocking in `<head>` → moved to the footer; only Click-to-Chat uses it, and the WhatsApp click was checked
   (`inc/plugins.php`). Project page mobile 88 → 94.
3. Product rails (`.prod-lineup`, `.specs`) scroll sideways on phones but could not be reached by keyboard → `tabindex="0"` +
   label (`tools/proto/service.mjs`, `template-parts/sections/products.php`).
4. Dimmed „Stromnetz“ label (Stromspeicher power cut, Wallbox) had 3.1 : 1 contrast → 5 : 1+ (`service-stages.css`).
5. Blog tables all named „Tabelle“ → „Tabelle 1 … n“ (`tools/blog-import.py` + data).
6. Server field errors shown under the field (`src/js/modules/form.js`).
7. Datenschutz link `https://“` (`tools/proto/legal.mjs`). Category/tag archives → 301 to /blog/, search → 404, categories out
   of the sitemap (`inc/seo.php`). 404 title „Seite nicht gefunden | Nobil Solar“ instead of „Page not found“ (Yoast option via the import).

---

## 5.3 DSGVO check

Date: 2026-10-27 · Target: nobil-local (WordPress). The live plugins CleanTalk and TelSender are deactivated locally → staging 5.4.

| Check | Result |
|---|---|
| Requests to other hosts **without consent**, 20 page types (`tools/consent-audit.mjs`) | ✓ none: no Google Fonts, Maps, analytics, social or CDN. No cookie. Browser storage only `nobil-consent` once a choice is made |
| Fonts | ✓ Geist self-hosted (WOFF2). No font host is contacted before a YouTube click |
| YouTube | ✓ poster from our server; the youtube-nocookie iframe only after the click. After that YouTube also contacts fonts.gstatic.com, googlevideo.com, i.ytimg.com, google.com, googleapis.com, ggpht.com (Datenschutz names Google as provider; lawyer to confirm) |
| WhatsApp button / links | ✓ nothing before the click (hover included) |
| Consent banner + „Cookie-Einstellungen“ | ✓ on every page. Rejecting is as easy as accepting. The dialog shows the saved state. Revoking after reCAPTCHA reloads the page (4.8; reCAPTCHA keys only on staging) |
| Impressum one click away | ✓ footer link on all 31 sitemap pages + /vielen-dank/ + 404 |
| Datenschutz one click away | ✓ footer on every page + the consent label of every form (Kontakt, short form, quiz, inline quiz) + the consent banner |
| Impressum content | ✓ § 5 DDG (not TMG), company, address, managing director, HRB + court, phone, e-mail, USt-ID, consumer dispute statement (no link to the EU ODR platform, which was shut down in July 2025), chamber + Meister title. Matches `docs/CONTENT.md` |
| Datenschutz vs. what the site does | completed in the draft (**NEU – bitte prüfen**): form metadata (page, time, UTM parameters), confirmation mail to the customer, Dachfoto as a file, WhatsApp button, „Teilen“ links (WhatsApp, Facebook, LinkedIn) under Ratgeber articles. Still open: MIGRATION §8 (TelSender Q30, CleanTalk SpamFireWall wording + address, Löschfrist + deletion routine, YouTube hosts) → lawyer Q24 |
| Personal data in the page source | ✗ → ✓ Ratgeber articles named the WordPress user „admin“ as author: schema Person with a Gravatar URL (hash of the e-mail), `<meta name="author">`, Slack „Verfasst von“, RSS creator. The public REST API `/wp-json/wp/v2/users` also listed the user with the old agency URL. Now: author = organisation „Nobil Solar“ (schema, RSS), no author meta, user list only for logged-in users (`inc/seo.php`) |

**For the lawyer (Q24), beyond the draft:**
- The Ratgeber is editorial content. Check whether the Impressum needs „Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV“.
- Licensed manufacturer photos: check whether the licences require a Bildnachweis.

---

## Launch guard for open content (2026-10-27)

If the owners have not answered Q4 / Q15 by launch, visitors must not see working text. `theme/nobil-v2/inc/sections.php`:
`nobil_show_drafts()` (true on local/staging, false in production), `nobil_filled()`, `nobil_project_rows()`; applied in
the project spec sheet + card badges, the project description and gallery (live without them: the spec sheet stands alone, data left,
mini map right), team roles, the „Hersteller · Modell“ label, and photo placeholders (live: an empty surface, `aria-hidden`, no icon, no MEDIA.md id).

| Page | Local (drafts shown) | Production mode |
|---|---|---|
| /projects/ | 24 open items | 0 |
| 6 project pages | 14 each | 0 |
| /uber-uns/ | 4 | 0 |
| /photovoltaik/, /photovoltaik-munchen/, /stromspeicher/, /wallbox/ | 1–3 „Hersteller · Modell“ | 0 |
| all 31 sitemap pages + Danke + 404 | – | 0, **except Datenschutz (2 TODO, intended → lawyer)** |

Checked with a temporary request flag at 1440 + 375 (removed afterwards): one h1, no heading skips, no overflow, no errors.

---

## PHP 8.2 compatibility (2026-10-28)

Owner plan (CLAUDE.md §4): IONOS PHP 7.4 → 8.2 after a compatibility check. Tested locally with Local's PHP 8.2.29 on the same
database (`tools/qa/php82/`: built-in server on :8082, the **live plugin set** — the 20 plugins active on nobil-solar.de; outgoing
network cut). WordPress 6.8.3.

| Check | Result |
|---|---|
| Syntax (`php -l`, 8.2): theme nobil-v2, old theme `nobil` (rollback), all 20 live plugins (≈ 6,400 files) | ✓ no error |
| All 31 sitemap pages + Danke, 404, archive redirect, search, feed, sitemap, REST, login: 7.4 vs 8.2 | ✓ same status and markup (only differences: Site Kit's tags, see below; Local's PHP 7.4 prints floats with 17 digits in the schema, PHP 8.2 cleanly) |
| Kontakt + Systemberechnung (all products, Dachfoto) sent on 8.2 | ✓ mails with attachment + customer confirmation in Mailpit |
| wp-admin on 8.2, 31 screens (dashboard, page editor with ACF sections, Ratgeber, Leistungen, Projekte, media, CF7, Anfragen, Nobil settings, Technik, Yoast, Redirection, Permalink Manager, plugins, themes, settings, users, WebP Express, UpdraftPlus, WPvivid, Click-to-Chat, CookieAdmin, Google Reviews, Site Health) | ✓ no fatal error, no warning |
| CleanTalk + TelSender (talk to third parties by themselves → not in web requests): loaded with all admin hooks via WP-CLI, network cut | ✓ |
| PHP notices / deprecations (WP_DEBUG, E_ALL) during all of it | ✓ **none** (only „translations_api" warnings = no network) |

**Verdict:** the switch to PHP 8.2 is safe for the new theme, the old theme and the current plugin versions. On IONOS: switch on
staging first (5.4), click through wp-admin once, then live. Rollback = switch back to 7.4 in the IONOS panel. The theme stays
7.4-compatible until the switch is done.

**Found on the way (live plugin set, not PHP):**
1. **YouTube does not start after the click in Chrome/Edge on the live site.** The plugin „Headers Security Advanced & HSTS WP"
   (active on live) sends `Permissions-Policy: … autoplay=(), … encrypted-media=() …` (plugin + `.htaccess`). With it the
   customer-video facade opens the player but it stays at 0 s, so the visitor has to click a second time. Measured through the 8.2 server
   with the plugin active: live value → YouTube paused at 0 s; corrected value → plays (6 s). The hero film still plays (muted).
   Safari/Firefox ignore this directive. **Fix = plugin setting (launch step 10, MIGRATION §8)**. The theme cannot override it,
   because Apache's `Header set` from `.htaccess` wins.
   Before / after: screenshots kept in the private repo (they show real customers)
2. **Site Kit** (live, Search Console only) printed `<link rel="dns-prefetch" href="//www.googletagmanager.com">` on every page
   (a DNS lookup for a Google host before consent; no script). The local consent audit could not see it (Site Kit is off locally) →
   the theme now only allows resource hints to our own host (`inc/plugins.php`).
