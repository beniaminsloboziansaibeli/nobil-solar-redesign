# Nobil Solar — redesign complet al unui site de energie solară

**Studiu de caz** · site live: **[nobil-solar.de](https://nobil-solar.de)** · client: Nobil GmbH, Augsburg (Germania)
· perioadă: octombrie – decembrie 2026 · rol: concept, design, front-end, temă WordPress, QA, lansare

| Înainte (site-ul vechi, octombrie 2026) | După (site-ul nou, live) |
|---|---|
| ![Pagina principală înainte, desktop](docs/case-study/before-home-1440.jpg) | ![Pagina principală după, desktop](docs/case-study/after-home-1440.jpg) |
| ![Pagina principală înainte, mobil](docs/case-study/before-home-375.jpg) | ![Pagina principală după, mobil](docs/case-study/after-home-375.jpg) |

> Capturile sunt făcute de pe site-ul public. În acest repository **nu** se află textele, pozele sau datele
> clientului — vezi [Ce lipsește din acest repository](#ce-lipsește-din-acest-repository).

---

## Problema

Nobil este o firmă de instalații (fotovoltaice, baterii, pompe de căldură, aer condiționat, wallbox) din Augsburg.
Site-ul vechi nu arăta calitatea firmei și nu ducea vizitatorul spre o cerere de ofertă:

- **arăta ca un șablon** — ierarhie slabă, mult portocaliu, poze generice, chiar și bucăți de CSS afișate ca text în pagină
  (se vede în captura „înainte“);
- **greu** pe mobil: temă WordPress cu un front-end vechi portat din Astro și pluginuri care își încărcau scripturile peste tot;
- **semnale de încredere slabe** pentru piața germană (cifre concrete, garanții, proiecte reale din regiune), iar consimțământul
  și serviciile externe trebuiau aduse în linie cu DSGVO;
- niciun drum clar spre „Beratung / Angebot“.

Condiții: URL-urile rămân aceleași (SEO), hosting partajat IONOS, **PHP 7.4** (upgrade abia după test), conținutul doar în germană,
rollback dintr-un clic.

## Ce am construit

1. **Prototip static** (`prototype/`) — fiecare pagină construită și aprobată mai întâi în HTML simplu, cu sistemul real de CSS/JS.
   Variante A/B/C puse una lângă alta (paginile `*-kombi.html` au o bară cu care alegi varianta pe fiecare secțiune).
2. **Design system** — tokeni (culori, scală tipografică fluidă, spațieri, raze, umbre, durate), un singur font (Geist),
   portocaliul folosit doar ca accent („punctul = soarele“), placeholdere `media-ph` cu formatul final al fiecărei poze.
3. **Temă WordPress nouă `nobil-v2`** (`theme/nobil-v2/`) care folosește **exact același** `src/` ca prototipul.
   Instalată lângă tema veche → revenirea înseamnă un clic.
   Conținut ca *flexible content* ACF, câmpurile generate din cod (`tools/acf-fields.mjs` → `acf-json/`), import automat
   prototip → WordPress (`tools/proto/export-wp.mjs` + `tools/wp/import-content.php`).
4. **Momente „wow“ planificate, câte unul pe pagină:** harta regiunii cu puncte care pornesc din Augsburg, fluxul de energie
   pe o casă izometrică (pe fiecare pagină de serviciu), pana de curent pe pagina Notstrom (vecinii se sting, casa ta rămâne aprinsă),
   cifra-cheie la articolele de blog. Toate au variantă statică pentru `prefers-reduced-motion` și conținutul rămâne în HTML.
5. **Conversie:** un singur CTA principal pe ecran, telefon + WhatsApp mereu la îndemână, quiz „Systemberechnung“ în pași,
   formulare cu validare accesibilă, banner de consimțământ propriu (fără CMP extern).

## Arhitectura

```
src/css/   main.css → @layer tokens, base, layout, components (30+), sections (30+), utilities
src/js/    main.js (1,6 KB gz) + 24 module încărcate leneș prin data-module="<nume>"
prototype/ pagini HTML generate din tools/proto/*.mjs (o sursă pentru conținut + markup)
theme/     nobil-v2: functions.php, inc/ (ACF, SEO, formulare, consimțământ, retenție date), template-parts/sections/
tools/     build, generatoare, QA, deploy, imagini, fonturi, semnături e-mail
```

- **CSS modern, fără framework:** custom properties, `@layer`, nesting nativ, `clamp()`, container queries.
  Nicio valoare „hard-codată“ în componente — totul trece prin tokeni.
- **JS fără framework:** module ES, fiecare funcție (meniu, quiz, consimțământ, facade YouTube, hartă, casa 3D…) e un modul
  încărcat doar când pagina are `data-module="…"`. GSAP + ScrollTrigger și Lenis doar unde e nevoie, Three.js doar pentru casa 3D.
- **Build cu esbuild** (singura dependență de dezvoltare) și server de dev propriu cu live reload / hot-swap CSS.
- **Buget de performanță verificat la fiecare build:** JS inițial ≤ 120 KB gz (real: **1,6 KB**), CSS ≤ 60 KB gz (real: 54,7 KB).
- **PHP compatibil 7.4 și 8.x** — testat automat (`tools/qa/php82/`), pentru că upgrade-ul serverului a venit abia după lansare.
- **DSGVO by design:** fonturi găzduite local, YouTube prin facade `youtube-nocookie.com` doar după clic, reCAPTCHA și
  Google Analytics doar după consimțământ, retragerea consimțământului șterge cookie-urile.

## Unelte de automatizare și QA

| Unealta | Ce face |
|---|---|
| `tools/build.js` | build + watch + server de dev (doar 127.0.0.1), raport de mărime gzip față de buget |
| `tools/proto/*.mjs` | generează toate paginile prototipului din date + componente (`npm run proto`) |
| `tools/acf-fields.mjs` | definește câmpurile ACF în cod → JSON versionat |
| `tools/proto/export-wp.mjs`, `tools/wp/*.php` | mută conținutul aprobat din prototip în WordPress (și ca plugin, pentru hosturi fără SSH) |
| `tools/theme-sync.mjs`, `tools/deploy/package.mjs` | copiază assets în temă, face pachete de release din commit, nu din copia de lucru |
| `tools/deploy/push-theme.mjs` | deploy prin SFTP cu cheie: upload în `nobil-v2.new`, apoi două redenumiri → zero momente cu temă pe jumătate; `--rollback` |
| `tools/review-pages.mjs` | toate paginile la 375 / 768 / 1440 px + reduced motion: erori, overflow, titluri, a11y de bază, linkuri moarte, LCP/CLS, octeți |
| `tools/qa/axe.mjs`, `links.mjs`, `lighthouse.sh`, `smoke.mjs`, `interactions.mjs` | axe-core WCAG 2.2, crawler de linkuri, Lighthouse, smoke test după deploy, test de interacțiuni (meniu, quiz, formulare) |
| `tools/consent-audit.mjs` | verifică ce cereri pleacă spre alte domenii înainte / după consimțământ |
| `tools/screenshot-pages.mjs`, `tools/section-shots.mjs`, `tools/compare-html.mjs` | capturi prin Chrome DevTools Protocol, fără dependențe |
| `tools/optimize-images.sh`, `tools/font-subset.py`, `tools/logo-kit.mjs` | AVIF/WebP, subset de font, variante de logo |
| `tools/email-signature/` | generator de semnături Outlook (HTML pe tabele, compatibil cu Outlook clasic / web / Mac) |
| `presentation/` | prezentarea conceptului: capturi → deck HTML → PDF, plus un film de ~45 s din prototip |

## Stack

HTML · CSS modern (layers, nesting, container queries) · JavaScript ES modules · esbuild · GSAP / ScrollTrigger · Lenis ·
Three.js · WordPress + ACF Pro + Contact Form 7 · PHP 7.4/8.x · Node.js (unelte) · Python (extracție conținut, fonturi) ·
Chrome DevTools Protocol · axe-core · Lighthouse · Claude Code (vezi `CLAUDE.md` și `.claude/commands/`).

## Rezultate

- **Lansat pe 20 noiembrie 2026**, pe aceleași URL-uri, cu tema veche păstrată pentru rollback.
- **Lighthouse pe site-ul live (mobil):** performanță **≥ 90** pe toate cele 12 pagini măsurate (după fixul bannerului de consimțământ), accesibilitate 96–100,
  best practices și SEO 100; desktop 92–100. CLS ≤ 0,025, TBT ≤ 20 ms.
- **Accesibilitate:** nicio încălcare WCAG 2.0–2.2 A/AA (axe-core, 20 de tipuri de pagini × 2 lățimi + stări deschise); meniu,
  acordeoane, quiz și formulare utilizabile din tastatură.
- **Linkuri:** 0 linkuri, assets sau ancore moarte pe toate cele 31 de pagini din sitemap.
- **Cross-browser:** Chrome, Firefox, Safari (WebKit) — 20 de tipuri de pagini × 15 configurații.
- Detalii complete: [`docs/QA.md`](docs/QA.md).

## Cum rulezi

```bash
npm install
npm run dev      # http://localhost:5173 — prototipul cu placeholdere
npm run build    # build de producție + raport de buget
npm run proto    # regenerează paginile prototipului
```

Pentru deploy: copiază `.env.example` în `.env` și completează datele SFTP (nu sunt în repository).

## Ce lipsește din acest repository

Repository-ul este o **copie curățată** a proiectului real, cu istoric nou:

- **imaginile** (echipă, clienți, produse, logo-urile partenerilor, certificări, video-ul din hero) sunt înlocuite cu placeholdere
  cu aceleași nume și dimensiuni — de aceea totul se construiește și rulează;
- **Impressum și Datenschutz** au date fictive (Musterfirma GmbH, Max Mustermann); numele clienților și ale echipei, telefoanele,
  adresele de e-mail și ID-urile video sunt înlocuite cu date fictive;
- **documentele interne** (inventarul de conținut, analiza concurenței, jurnalul de lucru, întrebările pentru client, Google Ads)
  și **datele serverului** au fost scoase; au rămas `docs/DESIGN.md`, `MIGRATION.md`, `QA.md`, `ROADMAP.md`, `RUNBOOK.md`;
- **fonturile** sunt toate sub SIL Open Font License (vezi `src/assets/fonts/LICENSES.md`).

Logo-ul și numele „Nobil“ aparțin clientului și apar aici cu acordul lui.

## Licență

Codul este sub licența [MIT](LICENSE). Excepții: numele și logo-ul „Nobil“ (ale clientului), fonturile (SIL OFL 1.1)
și capturile site-ului live — detalii în [`LICENSE`](LICENSE).

---

Concept, design și implementare: **Beniamin Slobozian-Saibeli**
