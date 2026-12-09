// One-off generator for prototype/richtung-ab.html — A × B idea panel, round 3 (near-white, no frames).
import fs from 'node:fs';
import path from 'node:path';
import { heroA } from './hero-a.mjs';
import { heroB, heroC } from './heroes-bc.mjs';
import * as D from './home-data.mjs';
import { HOME, LEISTUNGEN_ALT, page, quizSection, siteFooter, zahlenSockel } from './home.mjs';
import { TOP_VARIANTS } from './top-products.mjs';
const { FAQ, FAQ_PAGES, MH, MW, P, PINS, QZ_SERVICES, S, T, alt, answer, box, c, extras, f, firstSentence, house, houseX, hq, hx, hy, kpi, leaders, mapSize, mapSvg, num, onLeft, onRight, pad, partSvg, parts, pct, poster, project, root, shadow, sn, steps, ytNote, ytUrl } = D;

const detail = (s, meta) => `<div class="detail" data-panel="${s.id}">
                <span class="detail__meta">${meta}</span>
                <h4>${s.name}</h4>
                ${s.num ? `<span class="detail__num">${num(s)}</span>` : ''}<span class="detail__kpi">${s.num ? s.label : s.label}</span>
                <p>${s.desc}</p>
                <a class="plus-link" href="${s.href}">Mehr zu ${s.name}</a>
              </div>`;

// ---------- Idea 1: Sonnenbahn ----------
const sunpath = `
        <section class="idea" id="sonnenbahn" aria-labelledby="i1">
          <header><span class="idea__tag">Idee 1 · „Sonnenbahn“</span><h3 class="dir__h3" id="i1">Ein Tag mit Ihrem Energiesystem</h3>
            <p>Keine Karten: die sechs Leistungen liegen auf der Bahn der Sonne – vom Morgen bis in die Nacht. Ein Klick, und die Sonne wandert dorthin. Erzählt, <em>wann</em> welches Bauteil arbeitet.</p></header>
          <div class="sunpath" data-module="switcher">
            <div class="sunpath__stage">
              <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path class="arc" d="M40 270Q500 -150 960 270"/><line class="horizon" x1="0" y1="300" x2="1000" y2="300"/></svg>
              <span class="sunpath__sun" aria-hidden="true"></span>
              ${S.map((s) => `<button class="sunpath__node" type="button" data-switch="${s.id}" data-x="${s.nx}" data-y="${s.ny}" style="--nx:${s.nx};--ny:${s.ny}" aria-label="${s.time}: ${s.name}"><span class="t">${s.time}</span><span class="n">${s.name}</span></button>`).join('\n              ')}
            </div>
            <div class="sunpath__details">
              ${S.map((s) => detail({ ...s, desc: s.story }, s.time)).join('\n              ')}
            </div>
          </div>
        </section>`;

// ---------- Idea 2: Haus-Explorer (click) ----------
const explorer = `
        <section class="idea" id="explorer" aria-labelledby="i2">
          <header><span class="idea__tag">Leistungen · gewählt: „Haus-Explorer“</span><h3 class="dir__h3" id="i2">Das Haus ist das Menü</h3>
            <p>Das Haus steht frei auf Weiß. Ein Klick auf ein „+“ öffnet rechts die passende Leistung; mit den Pfeilen geht es weiter. (Die Haus-Illustration wird später schöner.)</p></header>
          <div class="explorer" data-module="switcher">
            <figure class="explorer__scene">
              ${houseX.replace(/class="house"/, 'class="house"')}
              ${S.map((s) => `<button class="hs" type="button" data-switch="${s.id}" style="--hx:${s.hx}%;--hy:${s.hy}%" aria-label="${s.name} anzeigen">+</button>`).join('\n              ')}
            </figure>
            <div class="explorer__side">
              ${S.map((s, i) => detail(s, `${String(i + 1).padStart(2, '0')} / 06`)).join('\n              ')}
              <div class="stepper"><button type="button" data-step="-1" aria-label="Vorherige Leistung">←</button><button type="button" data-step="1" aria-label="Nächste Leistung">→</button></div>
            </div>
          </div>
        </section>`;

// ---------- Idea 3: Objekte im Raum ----------
const objects = `
        <section class="idea" id="objekte" aria-labelledby="i3">
          <header><span class="idea__tag">Idee 3 · „Objekte im Raum“</span><h3 class="dir__h3" id="i3">Frei stehende Objekte, versetzt wie in einem Magazin</h3>
            <p>Jede Leistung als Objekt mit weichem Schatten, die Kennzahl groß und dünn darüber – zwei versetzte Spalten statt Raster. Später gegen echte Produktfotos tauschbar.</p></header>
          <ul class="objects">
            ${S.map((s) => `<li class="object">
              <div class="object__art">${s.num ? `<span class="object__num" aria-hidden="true">${num(s)}</span>` : ''}${partSvg(s)}</div>
              <h4>${s.name}</h4><span class="detail__kpi">${kpi(s)}</span>
              <p>${s.desc}</p>
              <a class="plus-link" href="${s.href}">Mehr erfahren</a>
            </li>`).join('\n            ')}
          </ul>
        </section>`;

// ---------- Idea 4: Großer Index ----------
const index = `
        <section class="idea" id="index" aria-labelledby="i4">
          <header><span class="idea__tag">Idee 4 · „Großer Index“</span><h3 class="dir__h3" id="i4">Große Schrift, lebendige Vorschau</h3>
            <p>Die Leistungen als große, ruhige Typografie. Fährt man über einen Namen, erscheint rechts das passende Objekt. Sehr elegant, sehr reduziert – ideal auch fürs Menü.</p></header>
          <div class="index">
            <ul class="index__list">
              ${S.map((s) => `<li><a href="${s.href}"><span class="name">${s.name}</span><span class="detail__kpi">${kpi(s)}</span></a></li>`).join('\n              ')}
            </ul>
            <div class="index__preview" aria-hidden="true">${S.map((s) => partSvg(s)).join('')}</div>
          </div>
        </section>`;


const stepText = (s) => `<div class="pr-text"><span class="tag">${s.tag}</span><h4>${s.title}</h4><p>${s.text}</p></div>`;
const process = `
        <section class="idea" id="ablauf" aria-labelledby="pr">
          <header><span class="idea__tag">Nächste Sektion · „So arbeiten wir“</span><h3 class="dir__h3" id="pr">Was nach Ihrer Anfrage passiert</h3>
            <p>Ruhig und praktisch: beantwortet nur, was man wissen will – was passiert, wie schnell, was es kostet, wie man anfängt.</p></header>

          <p class="pr-variant">Gewählt · „Der erste Schritt“</p>
          <div class="first">
            <div class="first__start">
              <span class="pr-num" aria-hidden="true">01</span>
              <h4>Was interessiert Sie?</h4>
              <p>${steps[0].text} <strong>${steps[0].tag}.</strong></p>
              <ul class="choices" aria-label="Energie-Quiz starten mit">
                <li><a href="#quiz" data-quiz-pick="pv">Photovoltaik</a></li><li><a href="#quiz" data-quiz-pick="battery">Stromspeicher</a></li><li><a href="#quiz" data-quiz-pick="heatpump">Wärmepumpe</a></li><li><a href="#quiz" data-quiz-pick="wallbox">Wallbox</a></li><li><a href="#quiz" data-quiz-pick="ac">Klimaanlage</a></li>
              </ul>
            </div>
            <ol class="first__next" start="2">
              ${steps.slice(1).map((s, i) => `<li><span class="n" aria-hidden="true">0${i + 2}</span>${stepText(s)}</li>`).join('\n              ')}
            </ol>
          </div>

          <p class="pr-variant">Alternative (gespeichert) · „Klarer Ablauf“</p>
          <div class="flow">
            <div class="flow__aside">
              <h3>In drei Schritten zu Ihrer Anlage.</h3>
              <p>Beratung und Angebot sind kostenlos und unverbindlich. Sie entscheiden erst, wenn alles auf dem Tisch liegt.</p>
              <div class="dir__actions"><a class="dir__btn" href="/quiz/">Anfrage starten</a></div>
              <p class="flow__call">Lieber persönlich? <a href="tel:+498210000000">0821 0000000</a><br>Mo–Sa, 07:30–18:00 Uhr</p>
            </div>
            <ol class="flow__steps">
              ${steps.map((s) => `<li>${stepText(s)}</li>`).join('\n              ')}
            </ol>
          </div>

          <p class="pr-variant">Alternative (gespeichert) · „In einem Satz“</p>
          <ol class="sentence">
            <li><details><summary><span class="txt">Heute anfragen.</span><span class="when">Online oder Telefon</span></summary><p>Ein paar Angaben zu Ihrem Haus genügen – online oder am Telefon. Beratung und Angebot sind kostenlos und unverbindlich.</p></details></li>
            <li><details><summary><span class="txt">Angebot innerhalb von 1–2 Werktagen.</span><span class="when">1–2 Werktage</span></summary><p>${steps[0].text}</p></details></li>
            <li><details><summary><span class="txt">Installation zum festen Termin.</span><span class="when">Ihr Termin</span></summary><p>${steps[1].text}</p></details></li>
            <li><details><summary><span class="txt">Danach rund um die Uhr betreut.</span><span class="when">24/7</span></summary><p>${steps[2].text}</p></details></li>
          </ol>
        </section>`;

// ---------- Kundenstimmen: the 6 real YouTube testimonials from the live site (IDs from the DB, ACF project „data" repeater) ----------

// ---------- Kundenstimmen round 1 (rejected 2026-10-07, kept as alternatives until final approval) ----------
const ytPh = (t, i) => `<a class="yt yt--ph" href="${ytUrl(t)}" data-yt="${t.yt}" data-ratio="${t.wide ? '16:9' : '9:16'}" data-title="Kundenvideo: ${t.name}, ${t.ort}">
                <span class="yt__poster" aria-hidden="true"></span>
                <span class="yt__proto">T${i + 1} · Poster 9:16${t.wide ? ' (Video 16:9)' : ''}</span>
                <span class="yt__play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>Video ansehen<span class="visually-hidden">: ${t.name}, ${t.ort}</span></span>
              </a>`;
const who = (t) => `<footer><strong>${t.name}</strong><span>${t.ort}</span></footer>`;
const rating = `<p class="kd-rating"><span class="big">4,9</span><span class="stars" aria-hidden="true">★★★★★</span><span>Bewertung bei Google</span></p>`;
const kundenAlt = `
          <p class="pr-variant">Alternative (behalten, Runde 1) · „Reel-Leiste“</p>
          <div class="reels" data-module="rail">
            <div class="kd-head">
              <h3 class="kd-title">Das sagen unsere Kunden</h3>
              ${rating}
              <div class="kd-arrows"><button type="button" data-rail="-1" aria-label="Zurück">←</button><button type="button" data-rail="1" aria-label="Weiter">→</button></div>
            </div>
            <ul class="reels__track" data-rail-track>
              ${T.map((t, i) => `<li class="reel">
              ${ytPh(t, i)}
              <blockquote><p>„${t.q}“</p>${who(t)}</blockquote>
            </li>`).join('\n              ')}
            </ul>
          </div>

          <p class="pr-variant">Alternative (behalten, Runde 1) · „Bühne“</p>
          <div class="stage" data-module="switcher">
            <div class="kd-head">
              <h3 class="kd-title">Das sagen unsere Kunden</h3>
              ${rating}
            </div>
            ${T.map((t, i) => `<article class="stage__item" data-panel="${t.id}">
              ${ytPh(t, i)}
              <blockquote><p>„${t.q}“</p>${who(t)}</blockquote>
            </article>`).join('\n            ')}
            <ul class="stage__people" aria-label="Kundenstimme wählen">
              ${T.map((t, i) => `<li><button type="button" data-switch="${t.id}"><span class="n" aria-hidden="true">0${i + 1}</span><span class="name">${t.name}</span><span class="ort">${t.ort}</span></button></li>`).join('\n              ')}
            </ul>
          </div>`;

// EKD principle: one customer story at a time, big real picture, square corners, thin type, quiet navigation
const kunden = `
        <section class="idea" id="kunden" aria-labelledby="kd" data-module="ytfacade">
          <header><span class="idea__tag">Nächste Sektion · Kundenstimmen (neu, nach EKD)</span><h3 class="dir__h3" id="kd">Eine Geschichte nach der anderen</h3>
            <p>Echte Kunden vor ihren Häusern, ein Zitat groß daneben. Ruhig blättern, Video erst nach Klick (DSGVO).</p></header>

          <div class="ks" data-module="switcher">
            <div class="ks__head">
              <h3 class="ks__title">Das sagen unsere Kunden</h3>
              <p class="ks__rating"><span class="big">4,9</span><span class="stars" aria-hidden="true">★★★★★</span><span>Bewertung bei Google</span></p>
            </div>
            ${T.map((t, i) => `<article class="ks__slide" data-panel="${t.id}" aria-label="Kundenstimme ${i + 1} von ${T.length}">
              <div class="ks__media">
                <a class="yt" href="${ytUrl(t)}" data-yt="${t.yt}" data-ratio="${t.wide ? '16:9' : '9:16'}" data-title="Kundenvideo: ${t.name}, ${t.ort}">
                  <img src="${poster(t)}" width="800" height="1000" alt="${alt(t)}" loading="lazy" decoding="async">
                  <span class="yt__play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>Video ansehen<span class="visually-hidden">: ${t.name}, ${t.ort}</span></span>
                </a>
              </div>
              <div class="ks__text">
                <span class="ks__count" aria-hidden="true">${pad(i + 1)} <span>/ ${pad(T.length)}</span></span>
                <blockquote class="ks__quote${t.q.length > 150 ? ' ks__quote--long' : ''}"><p>„${t.q}“</p>
                  <footer><strong>${t.name}</strong><span>${t.ort}</span></footer></blockquote>
              </div>
            </article>`).join('\n            ')}
            <div class="ks__nav">
              <ul class="ks__tabs" aria-label="Kundenstimme wählen">
                ${T.map((t) => `<li><button type="button" data-switch="${t.id}"><span class="name">${t.name}</span><span class="ort">${t.ort}</span></button></li>`).join('\n                ')}
              </ul>
              <div class="ks__arrows"><button type="button" data-step="-1" aria-label="Vorherige Kundenstimme">←</button><button type="button" data-step="1" aria-label="Nächste Kundenstimme">→</button></div>
            </div>
            <div class="ks__foot"><a class="plus-link" href="/projects/">Mehr Kundenstimmen</a>${ytNote}</div>
          </div>
${kundenAlt}
        </section>`;

// ---------- Region Bayern / BW: dot map, Augsburg = the sun (HQ), customer pins open their story ----------

const rgBlock = (mod = '') => `
          <div class="rg${mod}" data-module="switcher">
            <div class="rg__text">
              <h3 class="rg__title">Wir sind in Bayern und Baden-Württemberg tätig.</h3>
              <p>Wir sind in Bayern und Baden-Württemberg für Sie im Einsatz. Mit fachlicher Kompetenz, hochwertigen Dienstleistungen und zuverlässigem Service stehen wir unseren Kunden in beiden Bundesländern zur Seite. Qualität, Termintreue und Kundenzufriedenheit stehen für uns an erster Stelle.</p>
              <ul class="rg__links" aria-label="Regionale Seiten">
                <li><a href="/photovoltaik-munchen/">Photovoltaik München</a></li>
                <li><a href="/muenchen-waermepumpen/">Wärmepumpen München</a></li>
              </ul>
              <div class="rg__cta"><a class="dir__btn" href="/kontakt/">Kontakt aufnehmen</a><a class="rg__tel" href="tel:+498210000000">0821 0000000</a></div>
            </div>

            <div class="rg-map">
              <div class="rg-map__stage" style="--mw:${MW};--mh:${MH};--hqx:${pct(hx, MW)};--hqy:${pct(hy, MH)}">
              ${mapSvg(leaders)}
              <span class="rg-map__state" style="left:20%;top:90%" aria-hidden="true">Baden-Württemberg</span>
              <span class="rg-map__state" style="left:76%;top:30%" aria-hidden="true">Bayern</span>
              <button class="rg-hq" type="button" data-switch="hq" style="left:${pct(hx, MW)};top:${pct(hy, MH)}"><span class="rg-hq__label">Augsburg</span><span class="visually-hidden"> – unser Standort</span></button>
              ${PINS.map((p) => `<button class="rg-pin" type="button" data-switch="${p.t}" style="left:${pct(p.x + p.dx, MW)};top:${pct(p.y + p.dy, MH)}" aria-label="Kunde in ${p.ort}">+</button>`).join('\n              ')}
              </div>

              <div class="rg-card" data-panel="hq">
                <span class="rg-card__meta">Unser Standort</span>
                <h4>Nobil Solar · Augsburg</h4>
                <p>Musterstraße 1, 86150 Augsburg<br>Mo–Sa 07:30–18:00 Uhr</p>
                <a class="dir__link" href="https://www.google.com/maps?cid=12254030924260489771" rel="noopener">Route planen</a>
              </div>
              ${PINS.map((p) => `<div class="rg-card" data-panel="${p.t}">
                <img src="${poster(p)}" width="800" height="1000" alt="${alt(p)}" loading="lazy" decoding="async">
                <span class="rg-card__meta">Kunde in ${p.ort}</span>
                <p class="rg-card__quote">„${firstSentence(p.q)}“</p>
                <p class="rg-card__name">${p.name}</p>
                <a class="dir__link" href="#kunden">Kundenstimme ansehen</a>
              </div>`).join('\n              ')}
            </div>
          </div>
`;
const region = `
        <section class="idea" id="region" aria-labelledby="rg">
          <header><span class="idea__tag">Nächste Sektion · Region Bayern &amp; Baden-Württemberg</span><h3 class="dir__h3" id="rg">Von Augsburg aus, in zwei Bundesländern</h3>
            <p>EKD-Prinzip Punktekarte – nur unsere zwei Bundesländer. Augsburg ist die Sonne; ein Klick auf „+“ zeigt den Kunden an diesem Ort.</p></header>

          <p class="pr-variant">Gewählt · dunkel (wie die aktuelle Website)</p>
          <div class="rg-band">${rgBlock(' rg--dark')}</div>
          <p class="pr-variant">Alternative (behalten) · hell</p>${rgBlock()}
        </section>`;

// ---------- Quiz (EKD principle: the first question sits right in the page). Options from the live quiz (old theme parts/quize.php) ----------
const chips = (name, options, type = 'radio') => `<div class="qz-chips">${options.map((o) => `<label class="qz-chip"><input type="${type}" name="${name}" value="${o}"><span>${o}</span></label>`).join('')}</div>`;
const field = (legend, inner, cls = '') => `<fieldset class="qz-field${cls}"><legend>${legend}</legend>${inner}</fieldset>`;
const actions = (step, last = false) => `<div class="qz-actions">
                  ${step > 1 ? '<button class="qz-back" type="button" data-quiz-back>← Zurück</button>' : '<span></span>'}
                  <button class="dir__btn" type="${last ? 'submit' : 'button'}" data-quiz-next>${last ? 'Weiter zu Schritt 4' : 'Weiter'}</button>
                </div>`;

const quiz = `
        <section class="idea" id="quiz" aria-labelledby="qz">
          <header><span class="idea__tag">Nächste Sektion · Quiz im Seitenfluss</span><h3 class="dir__h3" id="qz">Die erste Frage steht schon da</h3>
            <p>Schritte 1–3 direkt auf der Startseite, Schritt 4 (produktspezifisch) und Kontakt auf der Quiz-Seite (Task 3.7). „Was interessiert Sie?“ in „So arbeiten wir“ springt hierher und hakt die Leistung an.</p></header>

          <div class="qz">
            <div class="qz__intro">
              <h3 class="qz__title">Wir starten Ihre persönliche Systemberechnung</h3>
              <p>Beantworten Sie 5 kurze Fragen – wir erstellen für Sie eine individuelle Ersparnisberechnung und eine passende Systemkonfiguration.</p>
              <ul class="qz__facts"><li>Kostenlose Beratung</li><li>Angebot innerhalb von 1–2 Werktagen</li></ul>
              <p class="qz__call">Lieber persönlich? <a href="tel:+498210000000">0821 0000000</a><br>Mo–Sa, 07:30–18:00 Uhr</p>
            </div>

            <form class="qz-form" action="/quiz/" method="post" data-module="quiz" novalidate>
              <div class="qz-progress" aria-hidden="true"><span class="qz-progress__label">Schritt <b data-quiz-num>1</b> von 5</span><span class="qz-progress__bar"><i></i></span></div>

              <fieldset class="qz-step" data-quiz-step="1">
                <legend class="qz-q" tabindex="-1">Was interessiert Sie?</legend>
                <p class="qz-hint">Sie können mehrere Punkte auswählen.</p>
                <div class="qz-tiles">
                  ${QZ_SERVICES.map((o) => `<label class="qz-tile"><input type="checkbox" name="interest" value="${o.v}"><svg class="part-svg" viewBox="0 0 200 150" aria-hidden="true">${parts[o.part]()}</svg><span>${o.name}</span></label>`).join('\n                  ')}
                </div>
                <label class="qz-check"><input type="checkbox" name="interest" value="unsure"><span>Ich bin mir nicht sicher</span></label>
                <p class="qz-error" data-quiz-error="Bitte wählen Sie mindestens einen Punkt." aria-live="polite"></p>
                ${actions(1)}
              </fieldset>

              <fieldset class="qz-step" data-quiz-step="2">
                <legend class="qz-q" tabindex="-1">Ihr Objekt</legend>
                <label class="qz-input"><span>PLZ / Ort *</span><input type="text" name="plz" placeholder="z. B. 86150 Augsburg" autocomplete="postal-code" required></label>
                ${field('Objekttyp', chips('objekt', ['Einfamilienhaus', 'Doppelhaus', 'Reihenhaus', 'Wohnung', 'Gewerbeobjekt']))}
                ${field('Sind Sie Eigentümer?', chips('owner', ['Ja', 'Nein']))}
                <p class="qz-error" data-quiz-error="Bitte geben Sie Ihre PLZ oder Ihren Ort an." aria-live="polite"></p>
                ${actions(2)}
              </fieldset>

              <fieldset class="qz-step" data-quiz-step="3">
                <legend class="qz-q" tabindex="-1">Dach &amp; Energie</legend>
                ${field('Dachform', chips('dach', ['Schrägdach', 'Flachdach', 'Sonstiges']))}
                ${field('Ausrichtung', chips('ausrichtung', ['Süd', 'Ost', 'West', 'kombiniert', 'Ich bin mir nicht sicher']))}
                ${field('Verschattung', chips('schatten', ['keine', 'gering', 'stark']))}
                <div class="qz-row">
                  <label class="qz-input"><span>Jährlicher Stromverbrauch, kWh *</span><input type="number" name="kwh" placeholder="z. B. 4500" inputmode="numeric" min="0"></label>
                  <label class="qz-check"><input type="checkbox" name="kwh_unsure" value="1"><span>Ich bin mir nicht sicher</span></label>
                </div>
                ${field('Stromtarif', chips('tarif', ['Standard', 'Tag-Nacht', 'dynamisch', 'Ich bin mir nicht sicher']))}
                <p class="qz-error" data-quiz-error="Bitte geben Sie Ihren Stromverbrauch an – oder wählen Sie „Ich bin mir nicht sicher“." aria-live="polite"></p>
                ${actions(3, true)}
              </fieldset>
            </form>
          </div>
        </section>`;

// ---------- FAQ + Kontakt (EKD principle: questions left, „not found? talk to us" right). Q&A verbatim from the service pages ----------

const faq = `
        <section class="idea" id="faq" aria-labelledby="fq">
          <header><span class="idea__tag">Nächste Sektion · FAQ &amp; Kontakt</span><h3 class="dir__h3" id="fq">Fragen klären, dann reden</h3>
            <p>Sechs Fragen, die vor jeder Anfrage kommen (Texte 1:1 von den Leistungsseiten). Rechts der direkte Draht – Telefon, WhatsApp, kurzes Formular.</p></header>

          <div class="fq">
            <div class="fq__list">
              <h3 class="fq__title">Häufig gestellte Fragen</h3>
              ${FAQ.map((f) => `<details class="fq-item" name="faq">
                <summary>${f.q}</summary>
                <div class="fq-item__a">${answer(f.a)}</div>
              </details>`).join('\n              ')}
              <p class="fq__more">Weitere Fragen und Antworten: ${FAQ_PAGES.map(([n, h]) => `<a href="${h}">${n}</a>`).join(' · ')}</p>
            </div>

            <aside class="fq-contact" id="kontakt" aria-labelledby="fqc">
              <h3 class="fq-contact__title" id="fqc">Ihre Frage ist nicht dabei?</h3>
              <p>Schreiben Sie uns – wir melden uns schnell bei Ihnen. Gemeinsam finden wir die passende Lösung.</p>
              <ul class="fq-contact__ways">
                <li><a href="tel:+498210000000"><span>Telefon</span>0821 0000000</a></li>
                <li><a href="https://wa.me/491600000000" rel="noopener"><span>WhatsApp</span>0160 0000000</a></li>
                <li><a href="mailto:info@example.com"><span>E-Mail</span>info@example.com</a></li>
              </ul>
              <p class="fq-contact__hours">Mo–Sa, 07:30–18:00 Uhr</p>
              <!-- [[TODO: 4.5 — Contact Form 7 (action, nonce, spam protection)]] -->
              <form class="fq-form" action="/vielen-dank/" method="post">
                <label class="qz-input"><span>Vollständiger Name *</span><input type="text" name="name" autocomplete="name" required></label>
                <label class="qz-input"><span>Telefonnummer *</span><input type="tel" name="tel" autocomplete="tel" placeholder="+49…" required></label>
                <label class="qz-input"><span>E-Mail (optional)</span><input type="email" name="email" autocomplete="email"></label>
                <label class="qz-check"><input type="checkbox" name="consent" required><span>Ich stimme der Verarbeitung meiner Daten gemäß <a href="/datenschutzerklarung/">Datenschutzerklärung</a> zu. *</span></label>
                <button class="dir__btn" type="submit">Jetzt Kontakt aufnehmen</button>
                <p class="fq-form__note">Wir werden uns in Kürze mit Ihnen in Verbindung setzen.</p>
              </form>
            </aside>
          </div>
        </section>`;

const plinths = `<dl class="trust-plinths">
            <div><dt>Garantie – je nach Produkt und Hersteller</dt><dd>10–25<span>J.</span></dd><div class="slab" style="--h:4rem" aria-hidden="true"></div></div>
            <div><dt>bis zu 80 % weniger Stromkosten</dt><dd>80<span>%</span></dd><div class="slab" style="--h:6.5rem" aria-hidden="true"></div></div>
            <div><dt>Kompetente Fachberater</dt><dd>15<span>+</span></dd><div class="slab" style="--h:9rem" aria-hidden="true"></div></div>
          </dl>`;

const html = `<!doctype html>
<html lang="de" translate="no">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Richtung A × B – Ideen | Nobil Solar (Prototyp)</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/assets/icons/app/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/icons/app/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/assets/icons/app/apple-touch-icon.png"><link rel="manifest" href="/assets/icons/app/site.webmanifest">
  <link rel="stylesheet" href="/dist/main.css">
  <script type="module" src="/dist/main.js"></script>
</head>
<body>
  <!-- TEMPORARY idea panel for task 1.3 (round 3): near-white, no frames. Generated markup. -->
  <main id="main" class="dirs">
    <div class="dirs__intro">
      <h1>Richtung A × B – neue Ideen</h1>
      <p>Fast weiß, leicht, ohne Rahmen und Kacheln. Vier freie Ideen für die sechs Leistungen; die Sockel tragen jetzt leise die Vertrauenszahlen.</p>
    </div>
    <nav class="dirs__nav" aria-label="Abschnitte">
      <a href="/home-kombi.html">Kombinieren →</a><a href="#hero">Hero (A)</a><a href="/hero.html">Hero-Varianten →</a><a href="#explorer">Leistungen (Haus)</a><a href="#ablauf">So arbeiten wir</a><a href="#kunden">Kundenstimmen</a><a href="#region">Region</a><a href="#quiz">Quiz</a><a href="#faq">FAQ &amp; Kontakt</a><a href="#sonnenbahn">Sonnenbahn</a><a href="#objekte">Objekte im Raum</a><a href="#index">Großer Index</a><a href="#beweis">Zahlen &amp; Kunden</a>
    </nav>

    <section class="dir" data-direction="ab" aria-label="Richtung A × B">
      <div id="hero"></div>${heroA('#explorer')}

      <div class="dir__wrap">${explorer}${process}${kunden}${region}${quiz}${faq}
        <section class="idea" aria-labelledby="archiv"><header><span class="idea__tag">Weitere Varianten (behalten)</span><h3 class="dir__h3" id="archiv">Alternativen für später</h3><p>Bleiben als Reserve – z. B. Sonnenbahn für eine Unterseite, Index fürs Menü.</p></header></section>${sunpath}${objects}${index}
      </div>

      <div id="beweis" class="dir__wrap">
        <section class="idea" aria-labelledby="i5">
          <header><span class="idea__tag">Sockel – leise integriert</span><h3 class="dir__h3" id="i5">Darauf können Sie bauen</h3></header>
          ${plinths}
        </section>
      </div>
    </section>
  </main>
</body>
</html>
`;
fs.writeFileSync(`${root}/prototype/richtung-ab.html`, html);
console.log('written', html.length);

// ---------- Home „Kombinieren" page: every section once, one variant visible, a bar to switch variants (module composer) ----------
// Variants are cut out of the idea sections above: drop the idea <header>, split at the „pr-variant" labels.
const variantsOf = (section) => section.trim()
  .replace(/^<section[^>]*>/, '').replace(/<\/section>$/, '')
  .replace(/<header>[\s\S]*?<\/header>/, '')
  .split(/<p class="pr-variant">[\s\S]*?<\/p>/).map((v) => v.trim()).filter(Boolean);
const [, procFlow, procSentence] = variantsOf(process);
const [, ksReels, ksStage] = variantsOf(kunden);
const [, rgLight] = variantsOf(region);
// ✓ variant = the final section from home.mjs (same markup as prototype/index.html); the alternatives keep their
// exploration markup inside the old .dirs/.dir context they were designed in.
const SLOTS = [
  { id: 'hero', name: 'Hero', full: true, variants: [['a', 'A „Video“'], ['b', 'B „Sonne“', heroB('#leistungen')], ['c', 'C „Live-Energie“', heroC('#leistungen')]] },
  { id: 'produkte', name: 'Top-Produkte', first: TOP_VARIANTS.buehne(), variants: [['buehne', 'C „Bühne“'], ['buehne-gross', 'C2 „Bühne groß“', TOP_VARIANTS.buehneGross('-gross'), true], ['raster', 'A „Raster“', TOP_VARIANTS.raster('-raster'), true], ['leiste', 'B „Leiste“', TOP_VARIANTS.leiste('-leiste'), true]] }, // 3c.5 ✓ user 2026-11-17: C
  { id: 'leistungen', name: 'Leistungen', title: 'Nobil Solar Lösungen', variants: [['haus-3d', 'Neues Haus · 3D · Linien'], ['haus-3d-pins', '3D · Pins auf dem Objekt', LEISTUNGEN_ALT.pins3d, true], ['haus-neu', 'Neues Haus · SVG', LEISTUNGEN_ALT.svg2, true], ['haus-foto', 'Haus · Foto', LEISTUNGEN_ALT.photo, true], ['haus-karte', 'Haus · Karte', LEISTUNGEN_ALT.card, true], ['haus', 'Haus · offen', LEISTUNGEN_ALT.open, true], ['haus-feld', 'Haus · Feld', LEISTUNGEN_ALT.field, true], ['sonnenbahn', 'Sonnenbahn', variantsOf(sunpath)[0]], ['objekte', 'Objekte im Raum', variantsOf(objects)[0]], ['index', 'Großer Index', variantsOf(index)[0]]] },
  { id: 'ablauf', name: 'So arbeiten wir', title: 'In 3 einfachen Schritten zu Ihrer Solaranlage', variants: [['erster', 'Der erste Schritt'], ['klar', 'Klarer Ablauf', procFlow], ['satz', 'In einem Satz', procSentence]] },
  { id: 'kunden', name: 'Kundenstimmen', module: 'ytfacade', variants: [['story', 'Kundenstory'], ['reels', 'Reel-Leiste', ksReels], ['buehne', 'Bühne', ksStage]] },
  { id: 'region', name: 'Region', variants: [['dunkel', 'Dunkel'], ['hell', 'Hell', rgLight]] },
  { id: 'zahlen', name: 'Zahlen', variants: [['sichtbar', 'Sichtbar'], ['sockel', 'Sockel', zahlenSockel, true]] },
  { id: 'quiz', name: 'Quiz', variants: [['studio', 'Produkte · Studio'], ['studio-model', 'Produkte · mit Modellname (vorher)', quizSection({ tiles: 'studio-model', k: '-model' }), true], ['illus', 'Illustrationen', quizSection({ tiles: 'parts', k: '-illus' }), true]] },
  { id: 'faq', name: 'FAQ & Kontakt', variants: [['standard', 'Fragen + Kontakt']] },
];

const legacy = (s, html) => `<div class="dirs"><div class="dir" data-direction="ab">${s.full ? html : `<div class="dir__wrap"><section class="idea" aria-label="${s.name} (Alternative)"${s.module ? ` data-module="${s.module}"` : ''}>${s.title ? `<h2 class="kb-title">${s.title}</h2>` : ''}
${html}
</section></div>`}</div></div>`;

const slot = (s) => `<div class="kb-slot" data-slot="${s.id}">
${s.variants.map(([v, label, html, final], i) => `<div class="kb-variant" data-variant="${v}" data-label="${label}"${i ? ' hidden' : ''}>
${i ? (final ? html : legacy(s, html)) : (s.first ?? HOME[s.id])}
</div>`).join('\n')}
</div>`;

const bar = `<nav class="kb-bar" data-module="composer" aria-label="Varianten kombinieren">
    <button class="kb-bar__toggle" type="button" aria-expanded="true" aria-controls="kb-controls">Kombinieren</button>
    <div class="kb-bar__controls" id="kb-controls">
      ${SLOTS.map((s) => `<label class="kb-ctl"><span>${s.name}</span><select data-slot-select="${s.id}">
        ${s.variants.map(([v, label], i) => `<option value="${v}">${label}${i === 0 ? ' ✓' : ''}</option>`).join('')}<option value="aus">— ausblenden</option>
      </select></label>`).join('\n      ')}
      <label class="kb-ctl"><span>Footer</span><select data-root-select="footer"><option value="dark">Dunkel ✓</option><option value="light">Hell</option></select></label>
      <button class="kb-reset" type="button" data-kb-reset>Gewählte</button>
    </div>
  </nav>`;

const kombi = page({
  title: 'Home – Varianten kombinieren | Nobil Solar (Prototyp)',
  robots: 'noindex',
  bodyClass: 'kb',
  comment: '<!-- TEMPORARY Home combination page: the ✓ variants are the final Home sections (tools/proto/home.mjs, same as index.html);\n       the bar switches to the kept alternatives. Generated by tools/proto/gen-ab.mjs — run `npm run proto`. -->',
  main: `${SLOTS.map(slot).join('\n')}\n    <div class="kb-end"></div>`,
  footer: siteFooter, // light markup; the bar sets <html data-footer> (dark ✓ by default)
  after: `  ${bar}`,
});
fs.writeFileSync(`${root}/prototype/home-kombi.html`, kombi);
console.log('written home-kombi', kombi.length);
