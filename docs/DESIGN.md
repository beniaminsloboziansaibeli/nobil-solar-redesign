# Design system — Nobil Solar

> Status: **DRAFT — not approved.** Filled in Phase 1 (tasks 1.2–1.4). Until approved, components may only use
> provisional tokens. Every approved decision is logged in §8 with date.
>
> **Provisional tokens now in `src/css/tokens.css`** (task 0.2 skeleton, placeholders only — replaced in task 2.1):
> `--color-ink` (logo graphite), `--color-paper` (white), `--font-sans` (system fonts), `--leading-body`, `--gutter`.

## 0. Design mindset (how Claude designs on this project — read before every design task)
Think and work like a senior designer with long experience who designs **for people**, not for portfolios.
1. **Start from the visitor's question.** Before drawing anything: who looks at this section, what do they want to know or do,
   what would make them trust us? Every section answers one question; every element must earn its place.
2. **Simple, practical, purposeful.** Not banal — but never decoration for its own sake. If an effect does not help
   understanding, trust or action, remove it. Prefer typography, whitespace, rhythm and concrete facts over effects.
3. **It must not look AI-made.** No generic gradients/glows, no stock-like 3D blobs, no icon-in-pastel-circle grids,
   no filler copy, no fake numbers. Real copy from CONTENT.md, real photos later, deliberate details.
4. **Calm hierarchy.** One clear primary action per view, generous space, few sizes, one accent (the orange dot = the sun).
   Light and airy (neutral white) as the base, with real contrast where it helps (rule 8) — photos/video, one graphite band.
5. **Freedom over boxes.** Compose freely like EKD (objects and type on white); avoid classic card grids and framed panels —
   except where a structure clearly helps (e.g. the EKD-like hero panel).
6. **Honest and German.** Concrete facts, guarantees, regional proof; formal „Sie"; never invent claims.
7. **Few, good options.** When a decision is needed, show 2 (max 3) clearly different variants, recommend one, explain why in
   one sentence. Keep rejected/parked variants documented instead of deleting the idea.
8. **Contrast and bold ideas (user, 2026-10-12).** The site must be beautiful and interesting, not only calm: don't fear
   contrast — a graphite band, big type, overlap/depth, the glowing sun. Every page/section offers at least one strong-contrast
   variant. „Calm" means uncluttered, not low-contrast. Still one dark band per page, square corners, orange only as the sun.
9. **Self-check before showing:** Does it read in 3 seconds? Is anything crowded or unnecessary? Mobile first (375 px)?
   Contrast AA? Would a real customer in Augsburg find it useful and trustworthy?

## 1. Audit of current site (task 1.2)
> 2026-10-05. Sources: full-page captures `docs/current-site/` (13 pages, 375 + 1440) + live checks in the browser
> (computed styles, network, LCP/CLS, 375 px emulation, no consent given). Content contradictions are tracked in
> `CONTENT.md` / `OPEN-QUESTIONS.md` and are not repeated here.

**Verdict:** a solid, clean template base (light, rounded cards, one font, orange CTAs) — but it reads as a
*generic installer theme*: no visual idea, everything has the same weight, orange is everywhere, the strongest assets
(real video testimonials, 4,9★, regional focus) are buried, and there are trust-breaking errors (English text,
placeholder pages, wrong numbers). Technically OK-ish, legally risky (tracking before consent).

### 1a. What works — keep the idea, redesign the execution
| What | Where | Keep as |
|---|---|---|
| Real **video testimonials** with name + Ort (Bobingen, Lehrberg, München, Bergkirchen…) | Home, `/projects/`, service pages | Strongest trust asset → spec cards (INSPIRATION §3) + facade video |
| Top bar USPs "Kostenlose Beratung · 24/7 Monitoring · 10–25 J. Garantie" + hours + phone | all pages | USP bar in hero; phone/WhatsApp always reachable (warranty wording → Q10) |
| 6 service cards with **one key number** each (bis zu 70 % Eigenstrom, 60 % weniger Heizkosten…) | Home, Über uns | Good scannable pattern; fix layout + consistent numbers |
| 5-step **Energie-Quiz** (Interessen → Objekt → Dach/Energie → Details → Kontakt) | Home, `/quiz/` | Funnel logic stays; start screen needs a real first question (3.7) |
| Process with concrete promises (Angebot innerhalb eines Werktags, Montage meist an einem Tag) | Home, service pages | Strong, specific → timeline (Q14) |
| Bayern & BW regional block + counters (600+, 80 %, 15+) | Home | Regional proof + big numbers |
| Concrete module specs (Wp, Wirkungsgrad, Hagelklasse) + Notstrom + E-Mobilität blocks | `/photovoltaik/` | Good expert content for the service template |
| Blog with 8 recent, long, structured articles (TOC, FAQ) | `/blog/` | SEO asset — article layout redesign (3.6) |
| Light base, generous radius, single font family, logo "nobil." | global | Base direction is right; refine, don't invert |

### 1b. What fails
**Visual / brand**
- **Orange overload:** every button, eyebrow, highlighted headline word, counters, form block (full orange) and FAQ tab are orange
  → no hierarchy, orange stops signalling "action". Contradicts the brief (orange = accent only).
- **No visual idea / wow:** stock-like photos (families with panels, SMA marketing, watermarked Envato), product cut-outs
  from different manufacturers, generic icons in pastel circles (blue/green/yellow/purple — off-palette).
- **Inconsistent surfaces:** white cards, grey panels, dark panels, orange panel, dark FAQ, peach boxes — 6+ background
  treatments on one page, without rhythm.
- **Typography:** Google Sans Flex only, H1 64 px weight 400 — OK, but blog headings fall back to a bold system font;
  orange word inside headlines ("**Nobil Solar**", "**3 Schritte**") is a cheap emphasis trick.
- Blog thumbnails: AI images with baked-in text (unreadable, inconsistent, look generated) → not allowed in new design (§6b-6).
- Danke page: neon-green check icon, off-brand. 404: just "404" + English "Home page".

**Hierarchy / UX**
- **Home = 14 sections**, several duplicates ("Sehen Sie, wie Solar funktioniert" twice, 2 video blocks, quiz teaser +
  form + CTA in almost every section). Target: 10–12, one question per section (CLAUDE §6.1).
- Hero has **2 equal CTAs** + video thumbnail + "So sparen Sie mit Solar" scribble → no single primary action.
- Hero eyebrow "Mehr über Nobil GmbH – SHK & Elektrotechnik Augsburg Deutschland" is SEO text, not a message.
- Service grid 2 + 3 + 1 → orphan card (Klimaanlage alone).
- Quiz block on Home is a dark box with only "Jetzt starten" → 5 empty step labels, no first question → low engagement.
- Contact form block on service pages has an **empty left half** (missing heading/text); partner logo slider shows
  white logos on white (invisible: AIKO, first logo).
- Single project pages are **empty placeholders** ("Project 2", "0 Min. Lesezeit", "Ähnliche Artikel" from the blog,
  author "admin") → must not exist publicly until real.
- City page `/photovoltaik-munchen/` = `/photovoltaik/` with "München" swapped in → thin/duplicate content.
- `/photovoltaik/` H1 says "Photovoltaik Augsburg" (generic service page pretends to be a city page; Cyrillic А).
- Testimonial slider cards on Home render empty (video thumbnail area blank in capture).
- Long SEO text on Home rendered in **Arial bold, unstyled**, cut off by a fixed-height container → looks broken.

**Content / trust**
- **Mixed languages:** cookie banner (EN), "See all Certificates", "Among Our Partners", "Watch now", "Find us",
  "Site map", "Contacts", "Location", "certified by", "Home page", breadcrumb "Error 404: Page not found";
  Impressum "ID-ul Umsatzsteuer" (RO). **du/Sie mix** ("Vertraue auf…", "Lade dein Elektroauto", "bewerte uns auf").
- **Contradicting facts across pages** (Bayern+BW vs. "ganz Deutschland"/Schweiz/Zürich, 600+ vs 4 000+, warranties) and
  **three different phone numbers** in header/footer/Kontakt → CONTENT.md ⚠️ table.
- Testimonial "Christian, Sachsen" is a SolaX partner statement, not a Nobil customer.
- "Kontakte" (page title), typos in popup/Impressum, § 5 TMG outdated.

**Mobile (375 px)**
- No horizontal scroll (live check ✔), fixed header 64 px ✔.
- **Floating WhatsApp button + reCAPTCHA badge** overlap content, buttons and form fields; cookie banner covers ⅔ of the hero.
- Broken image icons + raw alt text visible on Home benefit cards and "Photovoltaik Augsburg" card (capture).
- Bayern/BW map block = huge dark box with a tiny map (≈ 700 px of nothing).
- 38 tap targets < 32 px on Home (social icons, slider dots, footer links).
- Very long single-column scroll (Home ≈ 10 screens of cards), no section shortcuts.

**Accessibility**
- White text on orange `#EF7830` (all primary buttons, orange form block): **2.8 : 1 — fails WCAG AA** (needs 4.5 : 1 at 16 px).
- 22 of 55 images without `alt` on Home; 45 images without `width/height`.
- Heading order mostly OK (1 H1), but H2 used for card titles/eyebrows; light-grey step text on mobile hard to read.
- Content revealed only by scroll animation (steps section blank in no-scroll captures) → risk for no-JS/crawlers.

**Performance (Home, desktop, live)**
- LCP ≈ 1.4 s (hero JPG, 65 KB) ✔, CLS 0.00 ✔, CSS 30 KB ✔.
- **JS too heavy:** ≈ 240 KB own + plugins (jQuery + migrate, CleanTalk, Google Reviews, GSAP, Fancybox, Swiper) and
  **reCAPTCHA ≈ 350 KB** loaded on every page; budget §7 = 120 KB gz.
- Images not in AVIF/WebP `<picture>` everywhere; no explicit dimensions (CLS risk on slow connections).

**Legal / DSGVO (observed before any consent — for the owner to check with their data-protection advisor)**
- **Google Fonts from `fonts.googleapis.com`** (Google Sans Flex) — IP transfer to Google; German courts have fined this.
- **Tracking fires while the cookie banner is still open:** Google Tag Manager, GA4, Google Ads remarketing
  (doubleclick, `rmkt/collect`), Microsoft Clarity, Google Maps embed (Kontakt + Home), reCAPTCHA.
- Impressum: outdated § 5 TMG (→ § 5 DDG), typos, RO label.
→ New build: self-hosted fonts (already decided), **consent-gated** scripts/maps/YouTube, reCAPTCHA only on form pages
  (or a privacy-friendlier alternative — decide in Phase 4). Logged as live-site fixes in `OPEN-QUESTIONS.md`.

### 1c. Consequences for the redesign (priority order)
1. **One accent:** orange only for the "sun/dot" + primary CTA *with dark text or dark button* (contrast) → palette in 1.3.
2. **One primary CTA per viewport** (Beratung/Angebot), secondary actions as text links; phone + WhatsApp in header/sticky bar,
   not a floating bubble over content.
3. **Home 10–12 sections**, each answering one question; remove duplicates; no SEO text wall (move to service/city pages).
4. **Trust first:** 4,9★ + 600+ + real testimonials + Meisterbetrieb/partners above the fold or right below it.
5. **Own visual language** instead of stock: illustrated house system (INSPIRATION §5d) + `media-ph` until real photos exist.
6. **German only, Sie only**, single source of facts (CONTENT.md), no placeholder pages in production.
7. **Service template that makes city pages genuinely local** (local projects, region, Förderung) — not search/replace.
8. Performance & privacy by default: self-hosted fonts, consent-gated third parties, lazy modules, JS ≤ 120 KB gz.

## 2. Direction (task 1.3)
Comparison page: `prototype/directions.html` (TEMPORARY, styles in `src/css/sections/directions.css`; both deleted after the
choice, the winner moves into `tokens.css` in 2.1). Same content in all three — only colour, type, shape and motion differ.

| | A „Klar & Ruhig" *(recommended)* | B „Nachtblau" | D „Schwarz & Weiß" | E „Sonnenaufgang" (wow) |
|---|---|---|---|---|
| Keywords | ruhig · präzise · editorial | technisch · hochwertig · leuchtend | minimalistisch · elegant · freundlich | emotional · spektakulär · warm |
| Base | paper `#F6F4EF` + ink `#1F2024` | night `#0E1E2B` / petrol `#14384A` + paper `#F4F6F7` | white `#FFFFFF`, light grey `#F4F4F5`, black `#0B0B0C` | night `#0F0C17` → plum `#2A1633` → ember `#7A2E2A` sky gradient, cream `#F6F1EA` |
| Orange `#EF7830` | sun/dot, key numbers; text orange `#B04A12` | sun glow + CTA (dark text) | **only** the dot/sun (numbers stay black/grey) | the rising sun itself (hero glow), gradient word in H1 — UI stays cream/white |
| Primary CTA | ink button + orange dot (16,3 : 1) | orange, night text (6,0 : 1) | black pill + orange dot (19,7 : 1) | cream button, night text (17,2 : 1) + soft glow |
| Type | Geist 300/400/500 | Manrope 600/700 + Inter | Inter Tight 500 (tight) + Inter | Instrument Serif 400 + italic (display) + Inter |
| Radii | 6 / 12 | 12 / 18 + soft shadow | pill buttons / 3 px near-sharp cards, no borders | 10 / 20, glass cards (backdrop blur) |
| Motion | slow, precise, line drawing | glowing flow, pulsing sun | short, soft, light | sun rises on load, stars fade, scroll-driven reveal, glow on hover |
Direction C „Handwerk & Natur" (sage/forest + Fraunces serif) was replaced by D at the user's request (2026-10-05).
E is a deliberately bold option: orange becomes the sky/sun (bigger than "accent only" from the brief) — UI elements stay cream/white.
All listed text/background pairs pass WCAG AA (ratios shown on the page).
**Chosen (user, 2026-10-06): „A × B"** — A's calm system (paper `#F6F4EF`, graphite `#1F2024`, Geist, orange only as the
sun/dot, small radii) **+ B's visual volume as depth**: layered soft shadows, panels overlapping the hero, isometric 3D plinths
and the house scene. **The site stays light; dark is only a small accent** (e.g. one quiz pill) — contrast comes from the
(dark) project photos later (user, 2026-10-06; first A × B draft with night-blue blocks was rejected).
Working page: `prototype/richtung-ab.html` (styles `src/css/sections/direction-ab.css`).
**Round 3–4 (2026-10-06/07, prototype `prototype/richtung-ab.html` + `prototype/hero.html`):**
- Background: pure, **neutral** white (no cream tints); dark only as accent, contrast from photos/video.
- **Hero: variant A „Video" chosen (for now)** — full-bleed film, square corners, white text on the picture, plus an
  **EKD-like white panel overlapping the film** with 5 tiles (Komponenten · bis zu 80 % · Intelligent gesteuert/24/7 ·
  4,9 Google + badges · Alles aus einer Hand). B „Der Punkt wird zur Sonne" (scroll wow) and C „Live-Energie" kept as alternatives.
- **Services: „Haus-Explorer" chosen** — numbered „+" hotspots on the house open the detail beside it **on click**
  (JS module `switcher`), with ← → stepper. House illustration to be redrawn nicer later.
  Kept as alternatives: „Sonnenbahn" (sun path, click moves the sun), „Objekte im Raum", „Großer Index" (menu idea).
  **Update 2026-10-13 (user): „Haus · Foto" ✓** — the detail card shows the service-page hero photo (S1–S6, 3:2, lazy 1280 px)
  above the text; „Haus · Karte" (previous ✓), „offen", „Feld" kept in home-kombi.
  **Update 2026-10-14 (user): „Neues Haus · 3D" ✓** — the house of the PV page in the explorer: Three.js house (module
  house3d, lazy, only ≥ 60rem) over its light SVG twin (house2.mjs, sky cut off); hotspots ride on the 3D parts (anchors
  pv, hp, battery, wallbox, new `ems` = above the inverter = Energiemanagement, new `ac` = window right of the door =
  Klimaanlage); pins live in a 5 : 4 layer (`.explorer__pins`) and move by translate/transform only (CLS 0). Phones keep
  the SVG twin with 1.75rem pins (`--control-h-xs`). The six details share one grid cell so the card never changes height
  (the house jumped on click). Kept: „Neues Haus · SVG", „Haus · Foto" (old house).
  Rejected: framed „Bento" mosaic, classic card grids, night-blue blocks.
  **Update 2026-10-14 (user: „the buttons hide what they show"): „Linien" ✓** — each „+" sits in free space beside the house (`OUT` offsets in % of the stage width, `tools/proto/home.mjs`); a hairline runs back to a small sun dot on the part (`.explorer__lead`, length/angle via CSS `hypot()`/`atan2()`). Same in SVG and 3D. Old pins-on-object kept in kombi as „3D · Pins auf dem Objekt".
- **Plinths („Sockel")** integrated lightly: trust numbers 600+ / 80 % / 15+ stand on low 3D slabs.
- **Process „So arbeiten wir": „Der erste Schritt" chosen (for now, 2026-10-07)** — step 1 is already the quiz start
  („Was interessiert Sie?" + service choice pills), steps 2–3 as a short list beside it. Saved alternatives: „Klarer Ablauf"
  (sticky aside: kostenlos & unverbindlich + CTA + phone/hours; plain numbered steps), „In einem Satz" (4 large lines = one
  sentence, native <details>). Rejected: „Treppe", „Energielinie" (too much). **Guiding principle (user): simple, practical, purposeful — no
  gimmicks, nothing that looks AI-generated; think like an experienced designer designing for people.**
- **Rule (user, 2026-10-07): never delete unchosen or rejected variants** — they stay on `richtung-ab.html` labelled
  „Alternative (behalten)" until the page gets final approval (Kundenstimmen round 1 „Reel-Leiste"/„Bühne" →
  `kunden-alt.css` + module `rail`; light region map below the dark one).
- **Square corners everywhere (user, 2026-10-07):** radius 0 for images, panels, buttons, chips, hotspots, arrows
  (`--d-radius-s/m: 0`, `--hx-radius: 0`). Only real round things stay round: the sun/orange dot, glows, small path nodes,
  the phone mockup.
- **Kundenstimmen (2026-10-07, round 2):** first round (rail of 9:16 cards / „Bühne" with rounded placeholders) rejected as
  not beautiful. Now **EKD „Kundenstory"**: one customer at a time — big real poster frame (4:5, square, full-bleed on
  phones) with a square orange play button, the quote large and thin beside it with a count „01 / 06", line tabs with
  names + square arrows below (modules `switcher` + `ytfacade`, video only after click via youtube-nocookie).
  Uses the 6 existing YouTube videos (MEDIA.md T1–T6). Approved by the user (2026-10-07).
  **Autoplay (user 2026-10-25):** plays on by itself every 5 s (`data-autoplay` on the switcher), the active tab line fills
  in orange as the clock; **no pause button** (user decision — WCAG 2.2.2 wants one; hover / keyboard focus / off-screen /
  hidden tab still pause it), stops for good on video start, off under reduced motion. Hero film: pause button removed too
  (same decision); it stays on its poster under reduced motion. All stories share one grid cell → no jump.
- **Region Bayern & BW (2026-10-07, built, waiting for verdict):** EKD dot map reduced to our two states — grey hex dots
  on white (BW a shade lighter), **Augsburg = the round orange sun** (HQ card: Musterstraße 1, hours, „Route planen"), square
  orange „+" pins at real customer towns (Bobingen, Bergkirchen, München, Lehrberg; dashed hairline to the exact spot when
  a pin is moved off it) open a small photo card (poster frame + first quote sentence + „Kundenstimme ansehen").
  Text column: live heading + copy, links to the München city pages, „Kontakt aufnehmen" + phone. Wow: dots radiate out
  from Augsburg on scroll (scroll-driven clip-path). Map generated from `tools/proto/data/bundeslaender-niedrig.geo.json`
  (isellsoap/deutschlandGeoJSON, The Unlicense) by `tools/proto/region-map.mjs` → inline SVG ≈ 32 KB (≈ 8 KB gz);
  in Phase 4 move it to an SVG file.
  **Variant 2 „dunkel"** (user asked, like the current site's graphite block): full-bleed graphite band `#1F2024`
  (square, `border-image` bleed — no horizontal scroll), white type, dots as white 13 % / 22 %, the Augsburg sun and
  pins glow, the photo card stays white. **Chosen: dunkel (user, 2026-10-07)** — the one dark band of the page.
- **Quiz im Seitenfluss (2026-10-07, built, waiting for verdict):** EKD principle — the first question is in the page.
  Left: live heading „Wir starten Ihre persönliche Systemberechnung" + text, 2 facts, phone. Right: thin progress line
  „Schritt n von 5", step 1 = 6 square tiles with the isometric part illustrations (orange border + check when selected)
  + „Ich bin mir nicht sicher"; step 2 Objekt (PLZ, Objekttyp chips, Eigentümer); step 3 Dach & Energie (chips, kWh or
  „nicht sicher", Tarif). „Weiter zu Schritt 4" stores the answers in sessionStorage and opens /quiz/ (step 4 + contact
  = task 3.7). The process pills („Der erste Schritt") now jump to #quiz and pre-select the service (no duplicate quiz).
  Options from the live quiz (old theme `parts/quize.php`). Klimaanlage tile added — NEU, bitte prüfen (not in the
  live quiz). Error texts NEU – bitte prüfen. Module `quiz`.
  **Step 1 „Studio" (✓ user 2026-10-25, Home + all service pages + /quiz/):** the tiles show the real licensed product
  cut-outs (Full-Black-Modul, Fronius Reserva, Fronius Wattpilot Flex, Bosch Compress, Bosch Climate 7000i, Fronius GEN24 —
  `QZ_SERVICES.product`, per-product `fit` box so all read at one size) on a soft floor shadow, name + model below. Choosing:
  white fill spreads from the click point (clip-path circle), product rises on a spring while its shadow tightens, graphite
  frame, the orange check pops and draws, the sun dot springs up before the name; unchoosing plays back. Reduced motion:
  instant. The isometric illustrations stay switchable on home-kombi („Illustrationen") / quiz-kombi.
- **Consent banner (2026-10-26, NEU – bitte prüfen):** own, no third-party CMP (`components/consent.css`, module `consent`). No
  analytics/marketing at launch (user) → one optional category „Spamschutz – Google reCAPTCHA" (user kept reCAPTCHA + CleanTalk).
  Light card bottom left (phones: across the bottom), orange top line, „Alle akzeptieren" + „Nur notwendige" equal, „Einstellungen"
  link; dialog from „Cookie-Einstellungen" in the footer. Choice in localStorage `nobil-consent` (12 months), event `nobil:consent`,
  `window.nobilConsent.get()`. Hidden on kombi pages. YouTube stays click-to-load (no category).
- **„Ihre Vorteile" on phones (user 2026-10-26):** accordion (`<details>`, module `fold`), only the first group open; all
  open from 48rem up (no toggle, no icon) and without JS. Same square „+"/orange „−" as the FAQ.
- **Zahlen „Sichtbar" (✓ user 2026-10-25, replaces „Sockel", kept on home-kombi):** each figure with a small drawing that
  explains it — 10–25 J. on a 0–25 years axis, 80 % as a filled line, 15+ as fifteen dots; built by scroll (CSS view(),
  static under reduced motion). 3 columns ≥ 60rem, number | drawing rows on tablets, stacked on phones. Tokens `--bar`, `--dot-figure`.
- **FAQ & Kontakt (2026-10-07, built, waiting for verdict):** EKD principle — left „Häufig gestellte Fragen": 6 general
  questions with answers 1:1 from the service pages (`tools/proto/data/faq-home.json`), native `<details name="faq">`
  (one open at a time, no JS), square „+" → orange „−"; links to the service FAQs below. Right, on a light grey field:
  „Ihre Frage ist nicht dabei?" + Telefon / WhatsApp / E-Mail rows, hours, short form (Name*, Telefon*, E-Mail,
  Datenschutz consent*, „Jetzt Kontakt aufnehmen") — texts from the live Home form. NEU – bitte prüfen: „Ihre Frage ist
  nicht dabei?", consent wording with link. Form backend = CF7 in 4.5.
- **Final Home direction (user, 2026-10-07): the current ✓ variants** — Hero A Video · Haus-Explorer · Der erste Schritt ·
  Kundenstory · Region dunkel · Sockel · Quiz im Seitenfluss · FAQ & Kontakt. Configurator and all alternatives stay
  until the final approval of the page.
- **Home „Kombinieren" page (2026-10-07):** `prototype/home-kombi.html` shows every Home section once in page order
  (Hero → Leistungen → So arbeiten wir → Kundenstimmen → Region → Zahlen → Quiz → FAQ & Kontakt) with a fixed bottom bar
  (module `composer`): one select per section switches the variant (✓ = currently chosen) or hides the section; the
  combination is kept in the URL hash, so a link reproduces it. Built by `gen-ab.mjs` from the same markup as
  `richtung-ab.html` (variants cut at the „pr-variant" labels); hero B/C markup moved to `tools/proto/heroes-bc.mjs`.

## 3. Color tokens (final — task 1.4, approved direction A × B)
Light, neutral and calm; graphite for type; **orange only as the sun** (accent, never a large surface).
One dark band per page at most (Home: Region). Contrast comes from real photos/video.

| Token (2.1 name) | Value | Use |
|---|---|---|
| `--color-bg` | `#FFFFFF` | page background |
| `--color-surface` | `#F6F6F5` | quiet fields: hero panel tiles, quiz tiles, contact panel (replaces `#F4F4F3`) |
| `--color-ink` | `#1F2024` | text, primary button, dark band background |
| `--color-muted` | `#686A70` | secondary text, labels, captions |
| `--color-line` | `#ECECEA` | hairline dividers (decorative only) |
| `--color-line-strong` | `#8A8C92` | **form field / checkbox / chip borders** (needs ≥ 3 : 1) — replaces `#DADAD6` on fields |
| `--color-accent` | `#EF7830` | the sun: logo dot, eyebrow dot, stars, progress line, map sun/spots, list markers, active tab line |
| `--color-accent-strong` | `#E26A22` | **filled UI with a white icon**: „+" buttons, play, map pins, checked boxes, selected-tile border — NEU, bitte prüfen |
| `--color-accent-text` | `#B04A12` | orange **text** (KPI labels, eyebrow text, errors) |
| `--color-on-dark` | `#FFFFFF` | text on the dark band / on photos |
| `--color-on-dark-muted` | `rgb(255 255 255 / .68)` ≈ `#B7B8B9` on ink | secondary text on dark |
| `--color-line-on-dark` | `rgb(255 255 255 / .14)` | dividers on dark |
| `--color-dot-1` / `--color-dot-2` | `#DEDEDB` / `#CFCFCB` (light) · white 13 % / 22 % (dark) | map dots BW / Bayern |
| illustration set | `#FFFFFF` · `#EFEFED` · `#DADAD6` · `#2B2C31` · `#8A8C92` + accent | isometric objects & house (top / left / right / dark / line) |

**Contrast (WCAG 2.1, measured):**
| Pair | Ratio | Verdict |
|---|---|---|
| ink on bg / on surface | 16.3 / 15.1 | AAA |
| muted on bg / on surface | 5.4 / 5.0 | AA (normal text) |
| accent-text on bg / on surface | 5.5 / 5.1 | AA (normal text) |
| white on ink (dark band) · on-dark-muted on ink | 16.3 · 8.2 | AAA |
| accent `#EF7830` on bg | 2.84 | **decorative only** — never text, never the only boundary of a control |
| white icon on accent-strong `#E26A22` · accent-strong vs bg / surface | 3.32 · 3.32 / 3.07 | ≥ 3 : 1 non-text (WCAG 1.4.11) |
| line-strong field border vs bg / surface | 3.36 / 3.11 | ≥ 3 : 1 non-text |
| accent on ink (pins/sun on dark band) | 5.7 | OK |
**To fix in 2.1/2.2 (prototype still uses the old values):** field + chip borders `#DADAD6` → line-strong; white „+"/play/pins
on `#EF7830` → accent-strong.

## 3b. Logo (final — task 1.5)
Wordmark **„nobil."** only (no „Elektrotechnik" lockup — user, 2026-10-07; that file stays on disk unused). Refined, not
redrawn: same shapes, same colours — graphite `#27282E` (kept as in the original logo; UI ink is `#1F2024`) + sun `#EF7830`.
Kit generated by `node tools/logo-kit.mjs` (`--png icon-b-n.svg` re-exports the icons); source = `logo-original.svg`.

| File (`src/assets/brand/`) | Use |
|---|---|
| `logo.svg` | standard — on white / light grey |
| `logo-on-dark.svg` | white letters + orange dot — dark band, dark areas of photos/film |
| `logo-mono-dark.svg` / `logo-mono-light.svg` | one colour — stamps, foil, engraving, fax/print in one colour |
| `icon-b-n.svg` | **app icon / favicon „n."** (chosen; `icon-a-punkt.svg` kept as alternative) |
| `src/assets/icons/app/` | `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `site.webmanifest` |

**Rules:** clear space on all sides = dot diameter (≈ ¼ of the logo height) · minimum 80 px wide on screen / 25 mm in
print — smaller → use the icon · the dot is always orange (or the single colour of a mono version) · never stretch,
recolour, outline, add shadows, place on orange or on busy photos · icon is square with sharp corners (platforms round it).
Overview page: `prototype/logo.html`.

## 4. Typography (final — one family)
**Geist only** (user, 2026-10-07) — self-hosted WOFF2, weights **300 / 400 / 500**, latin subset (ä ö ü ß) + ← → ≤ ≥ ≈ ₂ (3b.4, `tools/font-subset.py`; U+2011 → hyphen glyph), unhinted, `font-display: swap`.
Elegance comes from size + weight contrast (thin, large display; calm 400 body), never from bold. No italics.
Fonts removed in 2.1: Manrope, Inter Tight, Instrument Serif, Inter (Inter only after the prototype chrome is gone).

| Token | Size (fluid) | Weight | Line-height | Tracking | Use |
|---|---|---|---|---|---|
| `--text-display` | `clamp(2.5rem, 1.3rem + 5vw, 5.25rem)` | 300 | 1.02 | −0.035em | hero headline (one per page) |
| `--text-h2` | `clamp(2rem, 1.4rem + 2vw, 2.75rem)` | 300 | 1.05 | −0.035em | section titles (Kundenstory title aligns to this) |
| `--text-h3` | `clamp(1.75rem, 1.2rem + 1.6vw, 2.25rem)` | 300–400 | 1.1 | −0.035em | sub-heads, quiz question, detail titles — max one step below h2 (product-page review 2026-11-19; was 2.75rem = h2) |
| `--text-quote` | `clamp(1.625rem, 1rem + 2.2vw, 3rem)` (long: `clamp(1.375rem, 1rem + 1.4vw, 2.125rem)`) | 300 | 1.15 / 1.25 | −0.025em | customer quotes |
| `--text-num` | `clamp(3rem, 2rem + 4.5vw, 5.5rem)` | 300 | 0.9 | −0.035em | key figures (600+, 80 %) |
| `--text-l` | `clamp(1.25rem, 1rem + 1vw, 1.5rem)` | 400 | 1.3 | 0 | FAQ questions, card titles, lead |
| `--text-m` (body) | `1.0625rem` (17 px) | 400 | 1.6 | 0 | body copy |
| `--text-s` | `0.9375rem` (15 px) | 400–500 | 1.5 | 0 | UI text, buttons, form labels |
| `--text-xs` | `0.8125rem` (13 px) | 400 | 1.4 | +0.08em uppercase for eyebrows/meta | eyebrows, meta, captions |
Measure: body max `36rem`; quotes `22–30ch`. Numbers `font-variant-numeric: tabular-nums` in counters.

## 5. Layout
- **Container:** `clamp(76rem, 75vw, 100rem)` content width (3c.2, 2026-11-17: 1216 px up to a ~1620 px viewport, 1440 px at 1920, max 1600 px — owners found 76rem narrow on wide screens), centred; **gutter** `clamp(1rem, 4vw, 2.5rem)`. Full-bleed only for: hero film,
  the dark band, the region map on phones, the Kundenstory picture on phones.
- **Wide screens (2026-11-20):** above 1920 px the root font size grows with the viewport (`html { font-size: clamp(100%, 100vw / 120, var(--root-max)) }`,
  `--root-max` 133.333 %): the approved 1920 layout scales as a whole — 1 rem = 21.3 px and container 1920 px at 2560, then fixed and centred
  (2133 px at 3440). Everything sized in rem/vw follows; media queries (rem = browser default) are unaffected. Below 1920 nothing changes,
  browser zoom-in still enlarges (the CSS viewport drops below 1920). Checked: 18 final pages at 2560 + 3440 without overflow.
- **Spacing scale:** `--space-1 .5rem` · `--space-2 1rem` · `--space-3 1.5rem` · `--space-4 2.5rem` ·
  `--space-5 clamp(3rem, 7vw, 6rem)`; **section rhythm** = `--space-5 × 1.3` top padding; dark band = `--space-5` inside.
- **Grid:** no global 12-col grid — sections compose freely (EKD principle) with a few proven splits:
  text 4fr | media 7–8fr (Region, Quiz), media 5fr | text 6fr (Kundenstory), list 7fr | aside 4fr (FAQ & Kontakt),
  1.5fr | 1fr (Haus-Explorer). Stack below the `lg` breakpoint.
- **Breakpoints (container queries on the section, mobile-first):** `sm 36rem` (tiles 3-up) · `md 48rem` ·
  `lg 60rem` (two-column splits) · max `76rem`. Prototype values 40/44/56rem normalise to these in 2.1.
  Checked at 375 / 768 / 1280 / 1440 / 1920.
- No horizontal page scroll ever; rails scroll inside their own track.

## 6. Shape, elevation, imagery
- **Radius: 0 everywhere** (user, 2026-10-07) — images, panels, buttons, chips, inputs, hotspots, arrows, tiles.
  Round only what is round by nature: the sun / orange dot, map dots, small path nodes, glows, the phone mockup.
- **Lines:** 1 px hairlines (`--color-line`) for dividers and list rows; 2 px for active tab / progress lines (accent).
- **Elevation (depth = B's „volume", used sparingly):** `--shadow-1: 0 1px 2px rgb(31 32 36/.04), 0 10px 30px rgb(31 32 36/.06)`
  for things lying *on* something (hero panel over the film, photo card on the map); soft drop-shadow under isometric
  objects (`0 30px 40px rgb(31 32 36/.12)`); glow for the sun/pins (`rgb(239 120 48 / .18–.35)`). No shadows on plain cards.
- **Imagery:** real photos/video only (no stock pretending to be Nobil, no AI people). Formats: hero film 16:9 (mobile
  4:5/9:16 cut), customer pictures **4:5** (from 9:16 poster frames, crop centre-top), map card 1:1 / 4:5, project
  photos 3:2. Dark gradient overlay only where white text sits on a picture. AVIF/WebP, `<picture>`, explicit size.
- **Illustration:** one isometric family (house, PV, Speicher, Wärmepumpe, Wallbox, Klima, EMS, plan) in the
  illustration set above + orange details; reused in Haus-Explorer, quiz tiles, process. House to be redrawn nicer (later).
- **Icons:** minimal — „+", „−", arrows, play, check; drawn as text/SVG in ink or white on accent-strong.

## 6b. Placeholders (no real photos/videos yet — see `docs/MEDIA.md`)
Goal: the site must look **finished and intentional** without photos, and accept real media later as a drop-in swap.

1. **Component `media-ph`** ("symbolic banner"): container with the **final aspect ratio** of the planned media,
   brand-tinted gradient (paper → soft ink/secondary tint), subtle grain/noise, one thin line icon
   (camera / play / roof / house) and optionally the orange dot as a "sun" detail. Same radius as real images.
   - Prototype: shows a small dev label with the MEDIA.md ID + ratio (e.g. `T3 · 16:9`), class `is-proto` only.
   - Production: no dev label, no "Foto folgt" text visible to visitors.
   - WordPress (2026-10-27): `nobil_show_drafts()` — on the live site (environment „production") the placeholder has no icon and no label
     (`aria-hidden`); `[[TODO]]` data rows, empty project descriptions/galleries and „Hersteller · Modell" are left out. Local + staging show them.
2. **Video testimonial card:** `media-ph` poster (16:9) + play button + real-looking structure
   (name, Ort, kWp, Speicher, Ersparnis) filled with `[[TODO]]` in prototype. Play button disabled until a video exists.
   Uses the YouTube click-to-load facade once videos are available.
3. **Process / "So arbeiten wir":** use **illustrations** (consistent line/isometric SVG style — same family as the
   energy-flow graphic) instead of photos. These stay even after photos arrive → less photo dependency overall.
4. **Hero:** must not depend on a photo. Preferred: illustrated/rendered **house-with-system scene** (PV, Speicher,
   Wärmepumpe, Wallbox — idea from enpal's 3D house render) that doubles as the wow animation (sun-path, energy flow).
   Real photo can replace or sit beside it later.
5. **Projects:** cards with `media-ph` + real data structure (Ort, kWp, Komponenten). Hide the projects section in
   production while it has fewer than 3 real projects (ACF toggle in Phase 4).
6. **Never** use AI images or stock photos that pretend to show Nobil customers/installations. Neutral stock
   (sky, roof texture, abstract) is OK only if marked `STOCK` in MEDIA.md.
7. WP (Phase 4): every image field optional; empty → `media-ph` renders (or section hides, per-section setting).

## 7. Motion
- **Tokens:** `--dur: 800ms` (UI + reveals) · `--dur-long: 1.2–1.6× dur` (photos, sun) · `--ease: cubic-bezier(.22, 1, .36, 1)`.
  Added 2026-10-25 (quiz Studio tiles): `--dur-quick: 450ms` (a check drawing in) · `--ease-fill: cubic-bezier(.65, 0, .35, 1)`
  Added 2026-11-27 (promo window on white pages): `--shadow-sheet` (rising shadow + 1px ring, phone bottom sheet) · `--shadow-card-float` (ring + deeper float, tablets +).
  Added 2026-11-26 (promo window): `--dur-step: 90ms` (stagger between items of one sequence — the 7 days fill one by one).
  (a fill you can watch spread) · `--ease-spring` (CSS `linear()`, one small overshoot; older browsers fall back to ease) ·
  `--pick-lift: -0.6rem` / `--pick-scale: 1.06` (chosen product) · `--color-surface-light` (raw surface for light islands on dark).
- **Patterns:** `detail-in` (opacity 0→1 + 0.75rem rise) when a panel/slide/step appears; photo fade + scale 1.05→1;
  hover: lift −4px on objects, scale 1.03 on photos, arrow nudge 0.35rem; hotspot pulse ring (2.6 s) until first use.
- **Scroll-driven (CSS `animation-timeline: view()`, no JS):** plinths rise, region dots radiate from Augsburg.
  JS only where needed (hero B sunrise).
- **Rules:** animate only `transform` / `opacity` / `clip-path`; content always in the HTML; every animation off under
  `prefers-reduced-motion: reduce` (static, fully readable); no autoplaying sound; video only after click.

### 7b. Component list (built on Home; formalised in 2.2–2.4)
| Component | Notes |
|---|---|
| Button primary | ink fill, white text, orange dot before the label; on dark: white fill, ink text |
| Text link | underline 1 px, offset .3em; „→" row links in lists |
| Plus link / hotspot / pin | square accent-strong, white „+", pressed = white with accent „×"/rotated |
| Square arrows | 3 rem, hairline border, used for steppers/sliders |
| Chips | square, line-strong border; selected = ink fill |
| Choice tiles | surface fill, isometric object, check box top-right; selected = accent-strong border + check |
| Inputs / checkbox | square, line-strong border, 3 rem high, focus ring ink 3 px |
| Accordion | native `<details>` (one open), square „+" → accent „−" |
| Line tabs | 2 px top line per item, active = accent; names hidden on phones |
| Progress line | 2 px track + accent fill, „Schritt n von 5" |
| Detail panel / switcher | one panel visible, `detail-in`; module `switcher` |
| Video facade | poster + square play, youtube-nocookie after click; module `ytfacade` |
| Photo card | white, `--shadow-1`, 1:1 / 4:5 photo, meta + quote + link |
| Dot map | generated SVG, sun = HQ, pins + hairline leaders; light & dark variants |
| Trust tiles (hero panel) | surface tiles inside a white panel overlapping the film |
| Plinths | 3D slabs under key figures |
| Eyebrow / meta | xs uppercase +0.08em, accent dot or muted |

### 7c. Wow plan per page (max one major wow; everything else quiet)
| Page | Major wow | Quiet details |
|---|---|---|
| Home | **Region map: dots radiate from Augsburg** (scroll) | hero film, hotspot pulse, plinths, Kundenstory photo fade |
| Service pages (PV, Speicher, WP, Wallbox, Klima, EMS, city pages) | **Energy-flow / sun-path on the isometric house** for that component (idea bank #1/#2) | inline quiz preselected, FAQ |
| Klimaanlage | warm → cool colour-temperature morph on scroll (idea #8) instead of energy flow | — |
| Notstrom (2026-11-13) | **the power cut** on the graphite band — **✓ A „Straße“ (user 2026-11-13)** (scroll: neighbours go dark, your house stays lit, „0 ms“), B „Schalter“ (visitor cuts the grid around the gateway), C „Stoppuhr“ (usual backup flickers for seconds vs. gateway); `notstrom-kombi.html`. Tokens `--st-wall`, `--st-roof`, `--st-wall-mine`, `--st-win-off`, `--st-glow` | photo-led details row, model table |
| Über uns | none (people & facts) — photo reveals only | timeline lines |
| Projekte | **project pins on the same dot map** (all projects), card opens on click | Kundenstory slider |
| Kontakt | map with HQ sun | — |
| Quiz | none — progress line, tile selection | — |
| Blog | **key figure per article** (list: stage of giant numbers lighting up; article: figure in the head) — user 2026-10-12 | chapter bar, sun as reading progress |

## 7d. Implementation (task 2.1)
- **Files:** `src/css/tokens.css` (every raw value) · `base.css` (Geist `@font-face`, element defaults, h1–h4 → display/h2/h3/l,
  `:focus-visible` ring, `::selection`, reduced-motion safety net) · `layout.css` · `utilities.css` (`.text-*` type classes,
  `.visually-hidden`). Overview: `prototype/styleguide.html` (Grundlagen; components added in 2.2–2.6).
- **Tokens added in 2.1** (not in the tables above): `--color-graphite` (raw `#1F2024`; `--color-ink` points to it so the
  dark band can remap ink) · `--color-ink-hover` `#3A3B42` (hover of ink-filled controls, from the prototype CTA) ·
  `--color-logo-ink` `#27282E` · `--font-mono` (styleguide/code only) · `--dur-long` = 1200 ms (1.5 × dur) ·
  `--glow-pin` · `--focus-width 3px` / `--focus-offset 2px` / `--focus-color` · `--section-space` · `--measure-quote`.
- **Layout classes:** `.container` (max `--container` incl. gutter) · `.section` (top rhythm + `container-type: inline-size`;
  `.section--end` adds bottom padding; `.section--tint` = quiet surface band to separate two look-alike sections, e.g. „Ausführlich“ before the FAQ) · `.section--dark` (remaps `--color-bg/surface/ink/muted/line/accent-text/dot-*`
  and `--focus-color` → components need no dark variants) · `.measure` · `.split--text-media | --media-text | --list-aside`
  (4|8, 5|6, 7|4 from 60rem).
- **Breakpoints** stay literal in queries (custom properties are not allowed in `@media`/`@container`): 36 / 48 / 60rem.
- **Temporary 1.3 pages** (`directions`, `richtung-ab`, `home-kombi`, `hero`, `logo`) keep their approved look: their local
  `--d-*` tokens now read from `tokens.css`, and zero-specificity resets in `directions.css` restore the old heading/strong
  defaults. Verified with a computed-style diff before/after (only fallback-font names changed). Old fonts (Manrope,
  Inter Tight, Instrument Serif, Inter) are loaded only by `directions.css` — deleted together with those pages.

## 7e. Core components (task 2.2)
Files in `src/css/components/` (layer `components`), shown on `prototype/styleguide.html` §06–10. Colours only via semantic
tokens → everything adapts inside `.section--dark` automatically.
| Class | Use |
|---|---|
| `.icon` (+ `--s`) | SVG sprite `src/assets/icons/sprite.svg` (16 icons, 24 grid, 1.5 px, square caps; filled: play, star, whatsapp). `<svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#arrow-right"/></svg>` — the WP theme sets the path to its own copy |
| `.btn` / `--secondary` / `--s` | primary = graphite + orange dot (one per viewport); secondary = hairline outline; compact for the header |
| `.icon-btn` / `--accent` / `--s` | square arrows (hairline `--color-line`, icon names the control); orange „+" = `--color-accent-strong` + white icon; `aria-expanded/pressed="true"` → white with orange „×" |
| `.link` · `.link-arrow` · `.link-plus` · `.link-rows > .link-row` | text link (orange underline on hover) · „Mehr erfahren →" · label + „+" square · full-width list rows (calm alternative to cards) |
| `.eyebrow` (`--plain`, `--accent`) · `.badges > .badge` (`--outline`) · `.rating` · `.chip` | labels; chips are buttons with `aria-pressed` (module `toggle`), border `--color-line-strong` |
| `.section-head` (`--split`, `--center`) | eyebrow + title (+ one sentence, + one action) |
| `.media-ph` (`--dark`, `.is-proto` + `data-media`) | placeholder with the final ratio (`--ratio`); dev label only in the prototype |
| `.cards` (`--2`, `--4`) | row of cards: 3 columns from 48rem, full-bleed swipe rail with snap on phones |
| `.card--photo` | **A** (EKD) — picture 4:5, title on top, label + orange arrow at the bottom. Services/themes once real photos exist |
| `.card--product` | **B** (1KOMMA5° / Enpal) — manufacturer cut-out on surface (`mix-blend-mode: multiply`), title, KPI (accent-text), one line, „Mehr erfahren" |
| `.card--article` | **C** — surface block, category + title, picture 3:2 flush at the bottom. Blog / Ratgeber |
| `.card--project` | **D** (Enpal) — picture 3:2, Ort, name, spec badges (kWp, Speicher). Projekte / Kundenstimmen |
Cards: whole card clickable via the stretched title link (`.card__link::after`), one link per card, hover = photo zoom 1.03 /
object lift. **Never cards on cards, never a page of only card grids** — mix with free compositions (user, 2026-10-07).
New tokens: `--control-h 3rem`, `--control-h-s 2.5rem`, `--icon`, `--icon-s`, `--lift`, `--nudge`, `--zoom`, `--scrim`;
2.6: `--logo-h 1.75rem`, `--dot 0.5rem`, `--check 1.25rem`, `--target-min 2rem`.

## 7f. Header & footer (task 2.3)
**Chosen (user, 2026-10-07): header A „EKD" + light footer.** Configurator with the kept variations: `prototype/header.html`
(bar at the bottom; state in the URL hash, e.g. `#header=b&footer=dark`) — B „1KOMMA5°" (solid bar, nav next to the logo,
large product pictures in the mega menu), C „floating" (inset white bar + shadow), footer dark. Never delete before final approval.
- **Header** (`components/header.css`, module `header.js` bundled in `main.js`): fixed, `--header-h` 4 / 4.5rem. Logo ·
  nav **Leistungen ▾ · Projekte · Über uns · Ratgeber · Kontakt** (from 60rem) · phone (number from 76rem, icon below) ·
  „Beratung anfragen" (`.btn--s`, from 48rem) · menu button (below 60rem). Pages with a hero film add
  `.site-header--overlay` → transparent, white items, soft scrim; white once scrolled (> 8px) or the menu is open.
  Pages without a film: solid bar, `main` gets `padding-top: var(--header-h)`.
- **Mega menu:** 6 services (cut-out thumbnail + KPI) + aside „In Ihrer Nähe" (München pages) + „Kosten berechnen" → /quiz/.
  Opens on click (no hover), closes on Esc (focus back to the button), click outside, focus leaving. No JS: hover/focus-within.
- **Drawer (phones/tablets):** native `<dialog>` (`showModal` → focus trap, Esc, inert page), slides in from the right, focus
  on „Menü schließen", scroll lock, opener `aria-expanded`. No JS: the menu button is a link to the footer navigation.
  **Variant E** (2026-11-19): narrow panel `--drawer-w-s` (page edge stays visible, tap closes), head = logo · phone ·
  WhatsApp (orange hairline + icon = the one accent) · close; service names only (17 px rows), München as two small pin
  links, pages as one flowing line (Projekte · Über uns · Ratgeber · Systemberechnung · Kontakt), foot = „Kostenlose
  Beratung" + Impressum · Datenschutz. The current page gets the sun dot (`aria-current`, set in `header.js`).
  Fits one 375 × 740 screen without scrolling. A–D + F stay switchable in the prototype (strip at the drawer bottom).
- **Footer** (`components/footer.css`): closing CTA (title + button + phone) · brand line + Google rating · Leistungen ·
  Unternehmen · Kontakt (both addresses, phone, WhatsApp, mail, hours) · trust logos (HWK Schwaben, Swisswatt Gold Partner,
  LfU Bayern) · © + Impressum / Datenschutz / Cookie-Einstellungen · Facebook / Instagram / YouTube (text links). Link
  lists 2-up on phones. Dark = `.site-footer.on-dark` (token remap; logos turned light).
- **Also added:** `.skip-link` („Zum Inhalt springen", utilities), `.on-dark` (remap without section spacing), icon `menu`,
  tokens `--header-h`, `--z-header`, `--z-overlay`, `--backdrop`.
- Copy NEU – bitte prüfen: „Lassen Sie sich kostenlos beraten.", „Unsicher, was zu Ihrem Haus passt?",
  „Ganzheitliche Energielösungen aus einer Hand – aus Augsburg für Bayern und Baden-Württemberg."

## 7g. Interactive components (task 2.4)
Files in `src/css/components/`, demos on `prototype/styleguide.html` §12–17. All work without JS (content in the HTML).
| Component | Markup / module | Notes |
|---|---|---|
| Accordion | `.accordion > details.accordion__item[name]` + `.accordion__icon` (plus + minus icons) | native, one open at a time via `name`; square „+" → filled orange „−"; answer `detail-in` |
| Line tabs | `.tabs[data-module="tabs"]` · `[role=tablist] > .tabs__tab[role=tab][aria-controls]` · `.tabs__panel[role=tabpanel]` | ARIA tabs, automatic activation, ←/→/↑/↓, Home/End, optional `[data-step]`; no JS → list hidden, all panels shown; `.tabs--compact` = lines only on phones |
| Slider | `.slider[data-module="rail"]` · `.slider__track[data-rail-track]` · optional `[data-rail="±1"]`, `[data-rail-count]`, `[data-rail-toggle]` · `data-autoplay="5000"` · `.slider--peek` | **Chosen (user): auto slider without controls**, dark landscape `.quote-card`s close together (gap 0.5 / 1rem), next card peeks at the edge, small position dots below (`[data-rail-dots]`, built by rail.js, active = larger orange). Autoplay loops, holds on hover / keyboard focus / touch / hidden tab / off-screen, never under reduced motion; swipe always works. Arrows/count/pause stay available in the module for other uses |
| Video facade | `[data-module="ytfacade"] .video > a[data-yt]` (+ `.video__note`) | nothing from YouTube before the click, then youtube-nocookie iframe; orange play square; stops on tab/step change. Posters must be self-hosted before launch |
| Key figures | `.stats[data-module="counter"] > .stat` · `.stat__value [data-count]` · `.stat__label` | real number in the HTML; counts up once at 50 % visibility (1.4 s, ease-out), width reserved (no shift), off under reduced motion |
| Form fields | `.form` · `.form__row` · `.field` (`__label`, `__optional`, `__hint`, `__error`) · `.input` · `.textarea` · `.select` (+ chevron icon) · `.check` (+ `.check__box`) · `.choices > .choice` · `.tiles > .tile` | labels above, square, `--color-line-strong` borders, 3rem, focus ring; errors via `aria-invalid="true"` or `:user-invalid` (accent-text border + message); „(optional)" instead of asterisks; checked = accent-strong box with white check |
| Quote card | `blockquote.quote-card` (p + footer strong/span) | graphite card, orange dot, white light quote, name + Ort; real customers only |
| Form styles | `.form` (A) · `.form--line` (B) · `.form--filled` (C) | **A „Klassisch" for now (user)**; B „Linie" and C „Gefüllt" kept in the styleguide (§17 tabs) for later |
Shared: `@keyframes detail-in` now lives in `base.css`. Copy NEU – bitte prüfen: „Was ist schon vorhanden?", „Noch nichts / PV-Anlage /
PV + Speicher", „Z. B. Dachfläche, Verbrauch oder Wunschtermin.", „Bitte geben Sie eine gültige E-Mail-Adresse ein.", consent sentence.

## 7h. Motion foundation (task 2.5)
- **Smooth scroll (Lenis 1.3, every page — user):** `src/js/motion/smooth-scroll.js`, own 5.5 kB chunk loaded after the first
  paint; `lerp 0.2`, wheel ×1 (short glide, ~0.3 s tail; was 0.12 / ×0.9 ≈ 0.5 s — owners felt a delay, 3c.3). Touch keeps native scrolling. Stopped while a modal `<dialog>` is open;
  `[data-lenis-prevent]` areas scroll natively (drawer). In-page anchors jump natively (focus moves). Off under reduced motion.
- **Scroll reveals (bundled, ~0.3 kB):** `data-reveal` (fade + rise `--reveal-y` 1.5rem), `data-reveal="fade"`,
  `data-reveal="photo"` (fade + 1.05 → 1); `data-reveal-stagger` on a parent = children one after another (`--stagger` 90ms).
  `--dur-long` + `--ease`, once per element, IntersectionObserver (−12 % bottom margin). Hidden start state only under
  `html.has-reveal` (JS + motion allowed) → content always visible without JS / for crawlers / under reduced motion.
  Don't put `data-reveal` on interactive elements with their own transitions (buttons) — wrap them.
- **GSAP 3.15 + ScrollTrigger:** `src/js/motion/gsap.js`, imported only by modules that need it (lazy chunk ≈ 44 kB gz,
  never on the initial load). Drives Lenis from the GSAP ticker. Write every scroll animation inside
  `gsap.matchMedia().add(MOTION_OK, …)` → nothing runs under reduced motion. First user: `parallax`
  (`[data-parallax="0.12"]`, scrubbed, inside an `overflow: hidden` frame). SplitText only when a wow moment needs it.
- **Budget now:** initial JS 1.2 kB gz (+ 5.5 kB Lenis right after), GSAP pages ≈ +45 kB → still far below 120 kB.

## 7i. Home final (task 3.1)
- **Source:** `tools/proto/home.mjs` (sections) + `home-data.mjs` (shared data: services, parts, house, steps, testimonials,
  map pins, quiz options, FAQ). `gen-home.mjs` → `prototype/index.html`; `gen-ab.mjs` → `home-kombi.html` (✓ = same markup,
  alternatives keep the old `.dirs` context). Header/footer markup is cut from `prototype/header.html`.
- **CSS:** one file per section, tokens only — `sections/hero.css`, `explorer.css`, `steps.css`, `story.css`, `region-map.css`,
  `plinths.css`, `quiz-inline.css`, `faq-contact.css` + `components/illustration.css` (`.ill-house`, `.ill-part`).
  Built from system components (`.section`, `.split`, `.section-head`, `.btn`, `.link-plus`, `.link-row`, `.icon-btn--accent`,
  `.video`, `.rating`, `.accordion`, `.tiles/.tile`, `.choice`, `.field/.input/.check`).
- **New tokens:** `--color-steel` (raw muted, for the white map card inside the dark band), `--ill-ground/-ground-side/-roof/
  -panel/-grid/-stone-front/-stone-side`, `--shadow-obj-color`, `--shadow-floor`, `--shadow-panel`, `--glow-faint`,
  `--dur-flow`, `--dur-pulse`, `--dur-drift`, `--sun`.
- **Changes vs. the exploration look:** section titles use the system h2 size (Kundenstimmen title smaller); „+"/„%" of key
  figures in accent-text (AA); hero panel 2 columns on tablets (36–60rem); hero CTA „Kostenlose Beratung" → #quiz;
  hotspot pulse stops after the first click (`.is-used`, switcher).
- **Hero film:** `<video autoplay muted loop playsinline>` + poster, `<source media>` 720p for phones, pause button
  (`.hero__toggle`, module `herovideo`), scrim = left `--scrim` + bottom `--scrim` + overall `--scrim-soft` (footage is bright).
- **NEU – bitte prüfen:** eyebrows „Leistungen", „So arbeiten wir"; visually hidden h2 „Nobil Solar in Zahlen".
- **Checked:** 375/768/1440, no horizontal scroll, one h1 + logical headings, no console errors, reduced motion (all
  animations off, Lenis off), CLS 0.009 (1440) / 0 (375), LCP = hero title, CSS 27.3 / JS 1.2 kB gz.

## 7j. Service page template (task 3.2, pilot Photovoltaik — approved 2026-10-10)
- **Chosen (user 2026-10-07):** hero B „Foto" (header overlays it, like Home) · energy flow A „Scroll" · house v2.
- **Source:** `tools/proto/service.mjs` (sections) + one data file per page `tools/proto/services/<slug>.mjs` (copy, facts,
  energy-flow stops, products, benefits, FAQ JSON from `data/faq-<slug>.json`). `gen-service.mjs` → `prototype/<slug>.html`
  (chosen variants, `CHOSEN` at the top) + `<slug>-kombi.html` (variant bar, TEMPORARY). City pages = same data shape.
- **Shared with Home** (one source in `home.mjs`): `ablaufSection(opts)`, `quizSection({ pick, intro })` (service pre-ticked),
  `faqSection({ items, more })`, `HOME.kunden`. `page({ overlay: false })` = solid header (no hero film).
- **Order:** Hero (breadcrumb, H1, lead, CTA + phone, 4 facts) · Energiefluss (wow) · 3 Schritte · Produkte (key figures)
  · Vorteile (4 groups) · Kundenstory · Quiz · FAQ & Kontakt.
- **Wow „Ein Tag mit Ihrer Solaranlage":** Home house + mast, wallbox, 5 flow paths; stops Mittags / Nachmittags / Abends /
  Stromausfall switch flows (`data-flows`), sun (`data-sun` high|low|down → evening sky, windows lit) and grid cut
  (`data-grid-off`). Module `energyflow` (IntersectionObserver, no GSAP); CSS transitions only, off under reduced motion;
  no JS → stop 1 on the stage, all stops listed. Variants: A „Scroll" (sticky stage) ✓ recommended · B „Tageszeiten" (buttons).
- **Hero variants:** A „Hell" (text + S1 photo 4:5, kept) · B „Foto" ✓ (full-bleed S1, white type).
- **House v2** (`tools/proto/house2.mjs`, `.ill2` in `components/illustration.css`; user: „more beautiful, our own"):
  generated isometric house — framed windows with glint, door, tiled roof with barge boards, 2 × 6 framed modules with
  one soft reflection, inverter + 3-module battery + wallbox on the gable, EV on the driveway, heat pump, grid cabinet,
  muted green bushes. Cables are always drawn grey; the active energy runs orange on top. Sky = warm gradient with the
  logo dot as a soft sun (HTML, moves per stop); evening = night layer fades in, the illustration's own tokens switch to
  the `--ill-night-*` set and the windows glow (`--ill-window-lit`). Labels are small chips. Old house kept as
  „Haus alt" on the kombi page. Next: reuse v2 for the Home Haus-Explorer (after approval).
- **3D house** (user 2026-10-10, Three.js approved): `src/js/three/house-scene.js`, lazy chunk via module `house3d` (≈ 245 kB gz,
  initial JS unchanged). One-storey Fachwerk house as a warm „Architekturmodell" (GTAO + SMAA), grey EKD-like platform,
  PV 3 × 7, tech gable front → back: inverter over battery („hub") · grid drop · heat pump (clear of windows) · wallbox
  beside the white EV. Graphite ducts; energy = orange dashes. Lines: PV straight down the gable; house line along the
  gable into the house (visible in the evening); grid drop beside the hub → along the ground to the street edge
  (fades in a power cut). Labels B „Nummern" ✓ (markers + legend; A „Adnotation", C „Kärtchen" kept).
- **Light house** (`tools/proto/house2.mjs`): symbolic SVG twin = poster while 3D loads, no-WebGL/no-JS fallback.
  Views: „Augenhöhe" ✓ (two-point perspective, near the 3D camera; user: „like EKD, from lower down"), „Leicht erhöht",
  „Iso von oben" (kept). Same parts, order and lines as the 3D; markers placed so the active ones never touch.
- **Legend:** a plain list under the picture at every width (overlaid it hid the tech); phones: two columns, markers 1.5rem.
- **Kombi bar:** Haus 3D ✓ / Leicht (SVG) · Ansicht leicht · Fassade · Beschriftung (`<html data-house|hview|walls|labels>`).
- **New:** `components/breadcrumb.css`, `sections/service-hero.css`, `energy-flow.css`, `products.css`, `benefits.css`,
  `.steps__note`; tokens `--ill-window-lit`, `--ef-sky-day`, `--ef-sky-night`.
- **NEU – bitte prüfen:** eyebrow „Ein Tag mit Ihrer Solaranlage"; module short names („ABC-Modul, Dual-Glass", „TOPCon,
  bifazial", „Back-Contact, Full Black"); fact label „1 Werktag bis zu Ihrem Angebot"; button „Solar-Check starten";
  stop „Abends" reuses the Home Speicher sentence.

## 7k. Über uns (task 3.3 — approved 2026-10-12)
- **Source:** `tools/proto/about.mjs` (copy + sections) · `gen-about.mjs` → `prototype/uber-uns.html` + `uber-uns-kombi.html`
  (team variants, TEMPORARY). CSS `sections/about.css`; token `--logo-cell`. `contactPanel({ title, text })` now exported from `home.mjs`.
- **Order:** Hero (service hero A „Hell", solid header, A1 placeholder, 4 Home facts) · Unser Ziel (statement + live text,
  6 services as link rows) · Unser Team · Qualität (split head, badges row, 15 partner logos in a hairline grid — grey,
  colour on hover; white SVGs as dark silhouettes; square rasters zoomed via `--logo-zoom`) · Kundenstimmen (Home) ·
  Abschluss (text + address left, contact panel right). No wow (§7c) — photo reveals only.
- **Team:** A „Reihe" ✓ (three equal portraits 4:5, phones: portrait left + words right); B „Bühne" kept (names as switcher, one
  large portrait + quote).
- **Content rules (user 2026-10-12):** Home numbers only; Bayern + BW only (no Schweiz/Zürich/timeline); Nobil.Pro is real;
  ESG sentence left out (unverified). NEU copy listed in OPEN-QUESTIONS Q22.
- **Without people (user 2026-11-12):** no team, no photos until the owners have them. Hero media = static region map
  (`.about-hero__map`: dots Bayern + BW, Augsburg sun, no pins/reveal); facts: „15+ Fachberater" → „10–25 J. Garantie".
  New order: Hero · Ziel · So arbeiten wir (Home `ablaufSection`, title = former team intro, button → `/quiz/`) · Qualität ·
  Kundenstimmen · Abschluss. Team A/B kept on `uber-uns-kombi.html` (default „ausgeblendet"). WordPress: every section has
  „Abschnitt ausblenden" (content kept, not rendered); the Team row is imported hidden → owner switches it on when ready.

## 7l. Kontakt + Vielen Dank (task 3.4 — approved 2026-10-12)
- **Source:** `tools/proto/contact.mjs` · `gen-contact.mjs` → `kontakt.html`, `vielen-dank.html` + TEMPORARY `kontakt-kombi.html`,
  `vielen-dank-kombi.html`. CSS `sections/contact.css`. `contactForm({ message })` exported from `home.mjs` (shared form).
- **Kontakt C „Dunkel + Panel" ✓:** intro + contact ways (Telefon, WhatsApp, E-Mail rows) + hours on a graphite band (the
  text cell painted full-bleed with `border-image`, so the panel stays outside the dark remap); white form panel
  (`--shadow-panel`) hangs over the band's lower edge (EKD, like the Home hero panel). Then „So finden Sie uns": Firmensitz
  Musterstraße 1 + Büro & Showroom Austraße 23/1/2 (user, Q6), „Route planen" links, dot map with the Augsburg sun — **no Google
  Maps embed** (DSGVO). Kept: A „Zweispaltig", B „Wege zuerst", D „Karte dunkel".
- **Form:** Name*, Telefon*, E-Mail, „Ihre Nachricht" (optional, user), consent — CF7 in 4.5.
- **Vielen Dank B „Dunkel" ✓ (recommended, kept with C):** check in the glowing sun on a graphite band, „So geht es weiter"
  (Home steps), „Sie möchten nicht warten?" (phone + WhatsApp), link rows; `noindex`. A „Hell" kept.
- **NEU – bitte prüfen:** OPEN-QUESTIONS Q23.

## 7m. Projekte (task 3.5 — approved 2026-10-12)
- **Source:** `tools/proto/projects.mjs` · `gen-projects.mjs` → `projects.html` (/projects/), `project/<slug>.html`
  (/project/<slug>/, 6 pages) + TEMPORARY `projects-kombi.html`, `project-kombi.html`. CSS `sections/projects.css`.
  Projects = the 6 real video customers (home-data `T`); slug = town (bobingen, augsburg, bergkirchen, muenchen, lehrberg, sachsen).
- **List top B „Dunkel" ✓:** h1 „Projekte" + live lead, 600+ / 4,9 proof line, and the wow: the region dot map on a graphite
  band with one „+" pin per project (Augsburg sun decorative); a pin opens the white photo card (`.region-card`, switcher)
  with „Projekt ansehen". Sachsen has no pin (off the map). A „Hell" kept.
- **List body B „Reihen" ✓:** one row per project — video facade 4:5 (plays in place), count, „Projekt in <Ort>", quote
  (`.story__quote--long`), spec sheet `.proj-specs` (Ort, Komponenten, Leistung, Speicher, Montage), link; rows mirror on wide
  screens. A „Raster" (spec cards, grid on every width) kept.
- **Single A „Video" ✓:** breadcrumb, „Kundenprojekt in <Ort>" + lead + quote + CTA left, customer video right; „Das Projekt"
  (description TODO + photos P<n>-1…3 as `media-ph`) with a sticky Steckbrief + mini map (line Augsburg → project);
  „Weitere Projekte" (3 spec cards); closing with the contact panel. B „Galerie" kept.
- **NEU – bitte prüfen:** h1/title/description/lead of the single pages, list description, „Ihr Projekt als Nächstes?",
  „Sie planen ein ähnliches Projekt?", „Alle Projekte". Specs + descriptions = Q15.

## 7n. Ratgeber / Blog (task 3.6 — approved 2026-10-12)
- **Source:** `tools/blog-import.py` cleans the 8 live posts (saved HTML) into `tools/proto/data/blog/*.json` (semantic HTML,
  no inline styles, h2 ids, AI images dropped, in-article hand-made TOC dropped); `tools/proto/blog.mjs` · `gen-blog.mjs` →
  `blog.html` (/blog/), `blog/<slug>.html` (/blog/<slug>/, URLs unchanged) + TEMPORARY `blog-kombi.html`, `artikel-kombi.html`.
  CSS `sections/blog.css`; JS modules `numstage`, `article`, `filter` (A/B), helper `motion/count.js`.
- **Wow (user asked for „bombă", overrides §7c „none"):** one **key figure per article**, always taken from the article's
  own text (Kennzahl: pre, number, unit, label — ACF fields in 4.3).
- **List C „Zahlen" ✓:** dark stage, h1 „Ratgeber" (NEU, live „Blog"); every article = a giant figure (`--text-mega`) + label
  + title; the one nearest the middle of the screen (or hovered/focused) lights up with the sun glow, counts up once and fills
  a sticky side panel (wide screens, aria-hidden) with category, title and the „Kurz gesagt" answer. Phones: teaser inline.
- **Article C „Bühne" ✓:** dark head with title left and the key figure (counts up, sun behind) right; sticky **chapter bar**
  under the header: „03 / 12" + current section, „Inhalt" dropdown (closes on pick / Esc / outside click), and the reading
  progress as an accent line with **the sun riding along it**; one reading column (`--measure-article`). Content components:
  `.callout--answer` („Kurz gesagt"), `.callout`, `.callout--cta` (graphite), `.pullquote`, `.sources`, `.table-wrap`.
- Reading time = words / 200 (live showed „1 Min." for two long posts). After the article: „Weitere Artikel" (same topic
  first) + contact panel. Kept: list A „Karten", B „Index" (with topic chips), article A „Seitenleiste", B „Zentriert".
- **New tokens:** `--text-mega`, `--text-article-h2`, `--measure-article`.
- **NEU – bitte prüfen:** h1 „Ratgeber", list title/lead („8 Artikel, 8 Zahlen …"), key-figure labels, „Persönliche
  Beratung statt Faustregel".

## 7o. Quiz / Systemberechnung (task 3.7 — approved 2026-10-12)
- **Source:** `tools/proto/quiz.mjs` · `gen-quiz.mjs` → `quiz.html` (/quiz/) + TEMPORARY `quiz-kombi.html`. CSS
  `sections/quiz-page.css` (+ `quiz-inline.css`); module `quiz` (now inline + page), `quizhouse` (A only).
- **Steps = the live quiz** (old theme `parts/quize.php`): 1 Interessen · 2 Objekt · 3 Dach & Energie (+ Dachfoto, tip) ·
  4 produktspezifische Angaben (only the blocks of the chosen services: Speicher, Wallbox, Wärmepumpe, Klimaanlage, EMS;
  PV only / unsure → one sentence) · 5 Kontakt (Name*, Telefon/WhatsApp*, E-Mail, Kommentar, consent*) → „Berechnung
  anfordern" (prototype: → /vielen-dank/; real submission in 4.5). Steps 1–3 = `quizSteps()` shared with the inline quiz;
  coming from Home / a service page the answers are restored (sessionStorage) and /quiz/ opens at step 4.
- **B „Fokus" ✓:** graphite stage, one centred column (46rem), the question at h2 size, tiles stay light (token remap on
  `.tile`), ends flush on the dark footer (hairline between). Kept: **A „Haus"** — the symbolic house (`house2.mjs`, parts
  now wrapped in `[data-part]` / `[data-duct]`) builds itself from the answers + live summary „Ihr System".
- **NEU – bitte prüfen:** page title „Systemberechnung in 5 Schritten", eyebrow „In 5 Schritten", breadcrumb label,
  „Öl" option, Klimaanlage question (Räume), hint under the submit; live „Planen Sie eine Wärmepumpe?" dropped (already
  chosen in step 1).

## 7p. 404, Impressum, Datenschutz (task 3.8 — approved 2026-10-12)
- **Source:** `tools/proto/legal.mjs` · `gen-legal.mjs` → `404.html`, `impressum.html`, `datenschutzerklarung.html` +
  TEMPORARY `404-kombi.html`. CSS `sections/legal.css`. `toc()` now exported from `blog.mjs`.
- **404 B „Dunkel" ✓:** graphite stage, „4●4" in `--text-mega` — the zero is the sun (rises once, static under reduced
  motion), h1 „Diese Seite gibt es nicht (mehr).", „Zur Startseite" + phone, „Beliebte Seiten" link rows (6 services,
  Projekte, Ratgeber, Kontakt); ends flush on the dark footer; `noindex`. A „Hell" kept.
- **Datenschutz:** live text (docs/content) in the Ratgeber reading layout A (sticky TOC, progress), content unchanged —
  must be regenerated for the new site before launch (Q24, task 5.3).
- **Impressum:** facts as label → value rows; fixed: „Angaben gemäß § 5 DDG" (live typo + old TMG), „Umsatzsteuer-ID"
  (live Romanian), „Kontakt" (live English), masked e-mail → info@example.com. Missing Geschäftsführer = `[[TODO]]`
  (Q25); craft data + phone (Q26). NEU copy: Q27.

## 7q. Service + city pages (task 3.10 — approved 2026-10-13)
- **Data:** one file per page in `tools/proto/services/` (shared bits in `shared.mjs`; Wärmepumpe Augsburg + München from one
  factory; PV München extends `photovoltaik.mjs`); FAQ from the live pages via `tools/faq-extract.py` → `data/faq-<slug>.json`.
  Template additions (`service.mjs`): optional `reasons` (numbered columns with one paragraph), `products.models` (items
  without a key figure), optional products, `flow.intro`, `flow.theme`.
- **Each page its own moment (user 2026-10-13: „pages look like the same page"):** the 3D house stays on Photovoltaik
  (+ PV München); the others get a service-specific stage, on a graphite band where it helps contrast (`.ef--dark`):
  - Stromspeicher ✓ (`theme: 'battery'`): big battery between sun and house; per stop the charge level (illustrative),
    the state line, flows; power cut = grid crossed out.
  - Wärmepumpe + München ✓ (`theme: 'heat'`): „Aus 1 kWh Strom werden 3 bis 5 kWh Wärme" (live FAQ) built from blocks —
    Umweltwärme (blue, 2–4), Strom (1), Heizwärme (orange, 3–5); with PV the power block turns orange.
  - Klimaanlage (`theme: 'climate'`): the room's colour per season (cool / warm / fresh / dry / solar).
  - Wallbox ✓ (`theme: 'charge'`): sun → wallbox → car with the car's charge bar (illustrative), grid at a cheap tariff;
    fact under it: charging time socket vs. wallbox („bis zu 50 % kürzer", live).
  - Energiemanagement ✓ (`theme: 'hub'`): Nobil.Pro in the middle, PV / Speicher / Wärmepumpe / Wallbox & E-Auto / Netz
    around it; lines light up per stop (in / out of the hub), node dots glow, grid crossed out on power loss.
  - München pages ✓ (`local` section, dark band): dot map with the city pin + Augsburg sun, a local text from the live
    München FAQ, the München customer (Kunde C.) — also first in the Kundenstory (`kundenSection({ first })` in home.mjs).
- **„Ihre Vorteile mit Nobil Solar" ✓ (`.benefits--boxed`, user: more contrast):** light grey blocks, 2 px orange top bar,
  orange corner bracket, number in accent.
- New tokens: `--climate-*`, `--heat-air`; icon `house` added to the sprite (17 icons).
- **NEU – bitte prüfen:** step-1 button labels, eyebrows of the stages, Wallbox function titles, model names, stop titles,
  Klimaanlage „Sie" instead of „du"; corrected live copy errors (PV titles copied onto Stromspeicher / Energiemanagement).

## 8. Decision log
| Date | Decision | Why |
|---|---|---|
| 2026-10-06 | Direction „A × B": A + B's volume as depth; light site, dark only as small accent; no classic card grids | User choice after comparing A, B, D, E and reviewing the first A × B draft |
| 2026-10-07 | Square corners everywhere (radius 0) | User: „mai cu colțuri, nu cu radius" |
| 2026-10-07 | Home = ✓ variants on home-kombi.html; all alternatives + configurator kept until final approval | User |
| 2026-10-07 | One font family: Geist 300/400/500 | User confirmed; calm, editorial, fewer requests |
| 2026-10-07 | Logo kit „nobil." only; app icon / favicon = B „n." | User choice on prototype/logo.html |
| 2026-10-07 | 2.6: styleguide approved — Phase 2 closed; changes continue during Phase 3 | User |
| 2026-10-07 | 2.5: Lenis smooth scroll on every page (gentle, native touch); reveals via IntersectionObserver; GSAP only lazy per module | User: smooth scroll everywhere; keep initial JS tiny |
| 2026-10-07 | 2.4: slider = automatic, no controls, high-contrast (dark) quote cards; form style A for now (B, C kept) | User feedback on the styleguide |
| 2026-10-07 | 2.3: header A „EKD“ (overlay on hero films) + light footer; B, C and dark footer kept in the configurator | User choice on prototype/header.html; one dark band per page stays possible |
| 2026-10-07 | 2.2: all four card types kept (A photo, B product, C article, D project), each for its own use; elegant cards OK but never cards-on-cards | User liked all; references EKD / 1KOMMA5° / Enpal |
| 2026-10-07 | 2.1: dark band = token remap (`.section--dark`), no dark component variants | One source of truth; components stay simple |
| 2026-10-07 | 3.1: Home final = `prototype/index.html`, generated from `tools/proto/home.mjs` — the same source renders the ✓ variants on home-kombi.html (`npm run proto`) | User: changes in the combinator must show on the clean Home |
| 2026-10-07 | 3.1: Haus-Explorer „Karte" — service detail on a surface card (open + „Feld" kept); footer **dark** (`.site-footer.on-dark`, light kept); hero without „Film ansehen" | User: more contrast; footer dark although Region is also dark (2 dark bands on Home, accepted) |
| 2026-10-07 | Accent split: `#EF7830` decorative, `#E26A22` filled UI, `#B04A12` text; field borders `#8A8C92` | WCAG non-text contrast ≥ 3 : 1 (measured) — NEU, bitte prüfen |
| 2026-10-12 | 3.3: Über uns approved — team A „Reihe" (B „Bühne" kept on uber-uns-kombi.html); template claims removed (Home numbers, Bayern + BW, no timeline) | User |
| 2026-10-12 | 3.4: Kontakt C „Dunkel + Panel" + Vielen Dank B „Dunkel"; no Maps embed; Austraße = Büro & Showroom | User: „prea puțin contrast" → C |
| 2026-10-12 | 3.5: Projekte — list top B „Dunkel" (map with project pins), list B „Reihen", single A „Video"; slugs = town | User (as recommended) |
| 2026-10-12 | 3.6: Ratgeber — list C „Zahlen" (key-figure stage), article C „Bühne" (key figure + chapter bar with the sun as progress); A, B kept | User asked for a bold wow („bombă") |
| 2026-10-12 | 3.7: Quiz B „Fokus" (dark stage, one question at a time); A „Haus" (house builds itself) kept | User |
| 2026-10-12 | 3.8: 404 B „Dunkel" („4●4", the sun is the zero); legal pages in the Ratgeber reading layout | User |
| 2026-10-13 | 3.10: every service page its own moment — house only on PV; battery, heat blocks, car charge, Nobil.Pro hub, climate colours; München pages with local proof; boxed „Ihre Vorteile" | User: „pages look like the same page", „more contrast, tasteful" |
| 2026-10-12 | Design rule: don't fear contrast and bold ideas — always offer a strong-contrast variant (DESIGN §0.8) | User |
| 2026-11-26 | **Year-end promo window** (`tools/proto/promo.mjs`, module promo, `components/promo.css`): non-blocking **card**, style **„Bühne“** (products on a sunrise glow; ≥ 64rem two columns: products left, text right), 7-day bar filling day by day. Bottom right, after the cookie choice + past the hero (≥ 4 s) or 10 s, 7 days quiet after closing, until 31.12. Only Home, Photovoltaik (+ München), Stromspeicher, Notstrom, Energiemanagement. Quiz = primary button, phone a quiet link, trust row (4,9 Google · Meisterbetrieb · 10–25 J. Garantie); phones without the picture. Modal + styles „Sieben“/„Tage“ kept (`?promo=modal`, `&style=`) | User (card, Bühne) + accepted conversion review points 1–7 |
| 2026-10-21 | Real product photos on every service page (owners' feedback). Photovoltaik: product section D „Modellreihe" — the module types side by side, product on a quiet field (cut-out, multiply), brand/model slot, key figure + facts; snap rail on phones (`.prod-*` in `sections/products.css`). A „Aktuell", B „Modell-Tabs", C „System" (components + partner logos) kept on photovoltaik-kombi.html | User choice; licensed photo sources: SolaX, Fronius (pages given by the user), any Bosch product |
| 2026-11-15 | Stromspeicher: section **E „Marken"** with two single-model cards — Fronius Reserva (Batteriespeicher) and SolaX X3-HYB-G4 PRO (Hybrid-Wechselrichter); rows `SP_ROWS` fit both device types (empty values hide in the card, „–“ in the table); intro explains battery + inverter and that the two are alternative systems. Unbranded All-in-One card removed | User choice |
| 2026-11-13 | Klimaanlage: same section **E „Marken"** — Midea (All Easy Pro, Xtreme Save Pro), Bosch (Climate 7000i, 6000iP, 3200i), Daikin (Emura, Perfera, Stylish); own rows `KL_ROWS` (Kühl-/Heizleistung, Effizienz, SEER, SCOP, Kältemittel, Schalldruck innen, Heizbetrieb bis, Steuerung, Luftreinigung, Garantie). Card logos: Midea as a dark monochrome PNG, Daikin now the official SVG (also on the logo wall, no zoom) | User choice |
| 2026-11-13 | Wärmepumpe (+ München): same section **E „Marken"** — Bosch (3 models), Viessmann (2), DVI (1); Fronius Ohmpilot as a quieter „Ergänzung“ block (`.brand-extra`) because it is no heat pump. Model data are free rows (`brandsRows`: label, card label, card/table) so modules and heat pumps share one template; optional short tab label (`tab`); card logos grey at full strength, white SVG marks dark | User choice |
| 2026-11-12 | Photovoltaik (+ München): product section **E „Marken"** — brand cards (AIKO, BAUER Solar; 2026-11-13 + Heckert Solar → 3 columns from 64rem, a snap rail below; profile at card-title size, smaller key figure), model tabs inside a card (from 2 models), key figure + data list + Datenblatt link, brand advantages; then „Welches Modul passt zu Ihrem Dach?" (3 rows) + folded comparison table built from the same data. Figures only from the manufacturer datasheets. F „Marken-Tabs" + A–D kept on photovoltaik-kombi.html. WP layout `products_brands` (`template-parts/sections/products-brands.php`) | User choice (owners: 2–3 brands instead of 3 module types) |
| 2026-10-21 | Stromspeicher + Wallbox: product section D „Modellreihe" with the licensed photos (Fronius Reserva, SolaX X3-HYB-G4 PRO, SolaX + Fronius Wattpilot Flex wallboxes); live model copy kept, brand ↔ model match + new intros NEU – bitte prüfen. Data: `products.lineup` (+ `lineupOnly` when it replaces the key figures) | User |
| 2026-10-25 | Wärmepumpe (+ München): line-up D with Bosch Compress 3800i / 5800i·6800i / 8800i AW (photos + copy from bosch-homecomfort.com); the live models (Viessmann & Co.) stay below under „Weitere Systeme, die wir installieren" (NEU) | User: take info + photos from the Bosch page |
| 2026-10-25 | Energiemanagement: new product section „Die Komponenten dahinter" (line-up D) — Fronius GEN24, Backup Controller & Switch, Ohmpilot; copy from fronius.com + NEU lines, bitte prüfen | User |
| 2026-10-25 | Klimaanlage: line-up D with the 6 live models + manufacturer photos (Daikin Emura/Stylish/Perfera as full-bleed packshots `.prod-stage--fill`, Bosch Climate 3200i/7000i cut-outs, Climate Class 8000i wall shot); Daikin living room beside the head. Licence: all products (user) | User |
| 2026-10-25 | Klimaanlage: Climate 6000iP replaces Climate Class 8000i; the climate animation shows the Bosch Climate 7000i (top unit, A+++/A+++); mega menu: Bosch Compress + Climate 7000i instead of the old generic shots | User |
| 2026-10-26 | Über uns H1 „Solar, Speicher und Wärme – aus Augsburg.“ (variant A of 3: B „Ihr Fachbetrieb für Solar und Wärme aus Augsburg.“, C „Energie aus einer Hand – für Bayern und Baden-Württemberg.“); 4 lines at 1440 instead of 5; lead without the repeated „aus Augsburg“. NEU – bitte prüfen | User |
| 2026-10-26 | „Ihre Vorteile" on service pages = B „Unternehmen": one neutral company block „Darauf können Sie sich verlassen" (Persönliche Beratung · Alles aus einer Hand · Geprüfte Qualität · Service nach der Montage) on all 8 service pages incl. PV, instead of the shared PV list. A „Pro Leistung" (per-service items) and the old block stay switchable on `<slug>-kombi.html`. Copy NEU – bitte prüfen | User |
| 2026-11-12 | Über uns without people: map instead of team photo, team section hidden (switch on in WP admin), „So arbeiten wir" added, 15+ Fachberater → 10–25 J. Garantie | User |
| 2026-11-17 | 3c.4: product showcase — **I „Bento“** for the lead product + **H „Split“** bands for the other brands, directly under the hero (Wärmepumpe + München first; G „Bühne“, H alone, E, F stay in the kombi configurator). Code `showcase.css`, `service.mjs` productsBento/Split/Stage; compare page `/showcase-compare.html` | User after owners' review round 2: products large and first, sell solutions not text |
| 2026-11-17 | 3c.6: product showcase per page — **Wärmepumpe** I4 „Hotspots“ (Viessmann Vitocal 250-A) + H2 · **Stromspeicher** I (Fronius Reserva) + H · **Klimaanlage** I3 „Panorama“ (Daikin Perfera) + H2 · **Photovoltaik** I2 „dunkel“ (Heckert ZEUS 3.0+) + H2 · **Notstrom** I (Sigen Energy Gateway) + H. I2 only where the energy flow is light (PV, Klima) — one dark band per page. Lead product + look = settings (`products.showcase.lead/look/models`). Wallbox (user 2026-11-15: one photo, no model texts) and Energiemanagement (no datasheet figures yet) keep their sections | User agreed to the proposal; dark-band rule moved I2 from Speicher/Notstrom to PV |
| 2026-11-17 | 3c.5: Home „Unsere Top-Produkte“ = **C „Bühne“** right after the hero — one product large (its page's hero photo), the others as a pick list (switcher), brand strip below (Bosch · Viessmann · Daikin · Fronius large). Products + order: `TOP_PRODUCTS` in `tools/proto/top-products.mjs` (keys of the service pages' showcase leads; later ACF on Home). A „Raster“ / B „Leiste“ kept on home-kombi | User |
| 2026-11-19 | Closing „Anfrage“ (Projekte, Projekt, Über uns, Ratgeber) = **B „Kontakt links“**: text + large tappable contact ways (+ hours or address, + „Mehr zu …“) left, a card with only the form right (title = the page's panel title; Projekte: „Rückruf anfordern“, NEU). Shared `requestBlock` (home.mjs) + theme `request.php`; A „Bisher“, C „Grafit-Band“, D „Kompakt zentriert“ kept on projects-kombi. New raw tokens `--color-paper-light`, `--color-line-light`, `--color-line-strong-light` (light island on the dark band, C) | User: the old block's left half was empty beside a tall panel |
| 2026-11-19 | **„Duel“** for a brand with exactly two models (first: Viessmann Vitocal 250-A vs 150-A): the claim word per row („Leiser“), the winner's value with the sun dot + a short note, values small; „Beide:“ line, one-sentence summary, both datasheets. Phones: no column header — each criterion carries two labelled boxes (winner on `--color-surface`, the other outlined). Admin switch = `duel.show` (ACF „Vergleich anzeigen“ in Produkte · Marken → Marken; off = the previous model tabs, kept on warmepumpen-kombi as „Gewählt, ohne Vergleich (vorher)“). Theme rendering comes with the 3c theme port. Code `splitBandDuel` (service.mjs), `.duel` (showcase.css) | User: compare the Vitocal models instead of figures; A „Duel“ chosen; no price claim (no source) |
| 2026-11-19 | **Energiemanagement around SMARTFOX — A „Drei Hebel“**: directly under the hero three numbered levers (Solarstrom selbst nutzen · dynamischer Tarif · § 14a, each with the devices it steers; accent line on the first only), SMARTFOX Pro 3 as the product (manufacturer photo, 6 sourced facts, sticky photo on desktop), § 14a explainer on a `.section--tint` band (one bar 11 kW → ≥ 4,2 kW that shrinks on scroll, Modul 1 + Modul 3 boxes, sources line), then the Fronius line-up. No new tokens. B „Tagesablauf“ (schematic 24 h chart) and C „SMARTFOX zuerst“ kept on energiemanagement-kombi. Code `tools/proto/ems.mjs`, `src/css/sections/ems.css` | User chose A; owners use SMARTFOX; market report §3.4 |
| 2026-11-19 | **Mobile menu = E** (compact A): every page listed (was missing München ×2, Systemberechnung, Impressum, Datenschutz), narrow side panel (`--drawer-w-s` 21rem, new token), names without KPI, pages as one flowing line, phone + WhatsApp as icons in the drawer head, WhatsApp with a small orange accent. Variants kept on every prototype page (switch strip, `?menu=a…f`): A old · B „Raster" (picture grid) · C „Liste" (accordion + action bar) · D (E with KPI lines) · F (E as a floating panel). Theme ported (`site-header.php`, pages = primary menu + Systemberechnung before Kontakt; legal = „Rechtliches" menu). Code `header.css` (Mobile menu variants), `header.js` | User: menu incomplete, wanted airier + more compact; B/C rejected („A, aber kompakter, kleinere Schrift, nicht ganz breit"); chose E + „kleiner Akzent auf WhatsApp" |
| 2026-11-20 | **Wide screens = A „proportional scaling“** above 1920 px up to 2560 px (root font size, see §5); B „only a wider container + larger type“ not built | User: on wide screens the site looked like a narrow column; chose A |
| 2026-12-04 | **Consent: + „Marketing – Google Ads“** as a third optional checkbox (after Statistik), same layout and equal buttons; shown only when an Ads ID is set (Nobil → Tracking), then the banner sentence names Google Ads. Copy NEU – bitte prüfen | Google Ads readiness (`docs/ADS.md`); user: own category, Consent Mode Basic, no GTM |
