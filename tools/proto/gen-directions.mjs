// One-off generator for prototype/directions.html (same markup ×3, only data-direction + spec data differ).
import fs from 'node:fs';
import path from 'node:path';
const out = path.resolve(import.meta.dirname, '../../prototype/directions.html');

const dirs = [
  { id: 'a', name: 'A „Klar & Ruhig“', keys: 'Ruhig · präzise · editorial',
    type: 'Geist 300 / 400 / 500 — eine Familie',
    motion: 'Langsam und präzise: weiche Einblendungen, Linien werden gezeichnet. Orange nur als Sonne und für Kennzahlen.',
    pairs: [['Text / Papier','#1F2024','#F6F4EF'],['Grau / Papier','#5B5D63','#F6F4EF'],['Orange Text / Papier','#B04A12','#F6F4EF'],['Button','#FFFFFF','#1F2024']],
    swatches: [['Papier', '#F6F4EF'], ['Tinte', '#1F2024'], ['Grau', '#5B5D63'], ['Linie', '#DEDAD1'], ['Sonne', '#EF7830'], ['Orange Text', '#B04A12']] },
  { id: 'b', name: 'B „Nachtblau“', keys: 'Technisch · hochwertig · leuchtend',
    type: 'Manrope 600 / 700 + Inter 400 / 600',
    motion: 'Energie fließt sichtbar: leuchtende Linien, pulsierende Sonne, weiche Parallaxe. CTA in Orange mit dunkler Schrift.',
    pairs: [['Text / Nacht','#EEF2F4','#0E1E2B'],['Nebel / Nacht','#A9B8C2','#0E1E2B'],['Text / Papier','#13202A','#F4F6F7'],['Button','#0E1E2B','#EF7830']],
    swatches: [['Nacht', '#0E1E2B'], ['Petrol', '#14384A'], ['Papier', '#F4F6F7'], ['Tinte', '#13202A'], ['Sonne', '#EF7830'], ['Nebel', '#A9B8C2']] },
  { id: 'd', name: 'D „Schwarz & Weiß“', keys: 'Minimalistisch · elegant · freundlich',
    type: 'Inter Tight 500 (eng gesetzt) + Inter 400 / 600',
    motion: 'Klar und leicht: kurze, weiche Bewegungen, runde Formen. Nur Schwarz, Weiß und Grau – der orange Punkt ist die einzige Farbe.',
    pairs: [['Text / Weiß','#0B0B0C','#FFFFFF'],['Grau / Hellgrau','#5F6066','#F4F4F5'],['Grau / Schwarz','#A1A1A8','#0B0B0C'],['Button','#FFFFFF','#0B0B0C']],
    swatches: [['Weiß', '#FFFFFF'], ['Hellgrau', '#F4F4F5'], ['Linie', '#E6E6E8'], ['Grau', '#5F6066'], ['Schwarz', '#0B0B0C'], ['Sonne', '#EF7830']] },
  { id: 'e', name: 'E „Sonnenaufgang“', keys: 'Emotional · spektakulär · warm',
    type: 'Instrument Serif 400 (+ Kursiv) + Inter 400 / 600',
    motion: 'Wow: Beim Laden geht die Sonne auf, die Sterne verblassen. Karten und Zahlen erscheinen beim Scrollen, Karten leuchten bei Hover. Nur transform/opacity.',
    pairs: [['Text / Nacht','#F6F1EA','#0F0C17'],['Grau / Nacht','#B9AEBF','#0F0C17'],['Sand / Nacht','#FFB27A','#0F0C17'],['Button','#0F0C17','#F6F1EA']],
    swatches: [['Nacht', '#0F0C17'], ['Pflaume', '#2A1633'], ['Glut', '#7A2E2A'], ['Sonne', '#EF7830'], ['Sand', '#FFD9B0'], ['Creme', '#F6F1EA']] },
];


const lum = (hex) => { const c = hex.match(/\w\w/g).map((h) => parseInt(h, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return ((x + 0.05) / (y + 0.05)).toFixed(1).replace('.', ','); };

const house = `
<svg class="house" viewBox="0 0 400 330" role="img" aria-label="Illustration: Einfamilienhaus mit Solaranlage, Stromspeicher und Wärmepumpe, darüber die Sonne">
  <circle class="halo" cx="335" cy="58" r="44"/>
  <circle class="sun" cx="335" cy="58" r="20"/>
  <polygon class="ground-side" points="20,220 200,310 200,322 20,232"/>
  <polygon class="ground-side" points="200,310 380,220 380,232 200,322"/>
  <polygon class="ground" points="200,130 380,220 200,310 20,220"/>
  <polygon class="roof-back" points="130.7,150 226,95 260.65,70 165.35,125"/>
  <polygon class="wall-l" points="200,270 130.7,230 130.7,150 200,190"/>
  <polygon class="wall-l" points="200,190 130.7,150 165.35,125"/>
  <polygon class="wall-r" points="200,270 295.3,215 295.3,135 200,190"/>
  <polygon class="roof" points="200,190 295.3,135 260.65,70 165.35,125"/>
  <polygon class="panel" points="204.33,174.75 280.57,130.75 256.32,85.25 180.08,129.25"/>
  <path class="grid" d="M196.36 159.8 272.6 115.8M188.05 144.2 264.3 100.2M223.39 163.75 199.14 118.25M242.45 152.75 218.2 107.25M261.51 141.75 237.26 96.25"/>
  <polygon class="detail" points="161.9,248 148,240 148,204 161.9,212"/>
  <polygon class="detail" points="219.06,223 242.9,209.25 242.9,185.25 219.06,199"/>
  <polygon class="detail" points="257.2,213 281,199.25 281,175.25 257.2,189"/>
  <polygon class="wall-l" points="322,262 311.6,256 311.6,226 322,232"/>
  <polygon class="wall-r" points="322,262 337.6,253 337.6,223 322,232"/>
  <polygon class="detail" points="322,232 337.6,223 327.2,217 311.6,226"/>
  <polygon class="wall-l" points="95,262 82.9,255 82.9,233 95,240"/>
  <polygon class="wall-r" points="95,262 117.5,249 117.5,227 95,240"/>
  <polygon class="detail" points="95,240 117.5,227 105.4,220 82.9,233"/>
  <circle class="grid" cx="106.3" cy="244.5" r="6"/>
  <path class="flow" d="M268 140 300 158 300 236 316 245"/>
  <path class="flow" d="M200 278 160 300 118 276 108 256"/>
</svg>`;

const block = (d) => `
  <section class="dir" id="richtung-${d.id}" data-direction="${d.id}" aria-labelledby="richtung-${d.id}-titel">
    <div class="dir__label">
      <h2 id="richtung-${d.id}-titel">Richtung ${d.name}</h2>
      <p>${d.keys}</p>
    </div>

    <div class="dir__hero">
      <div class="dir__wrap dir__hero-grid">
        <div>
          <p class="dir__eyebrow">SHK &amp; Elektrotechnik aus Augsburg</p>
          <p class="dir__title">Ihr komplettes <em>Energiesystem</em> mit Solaranlage, Speicher und Wärmepumpe.</p>
          <p class="dir__lead">Ganzheitliche Energielösungen aus einer Hand: Solaranlagen, Stromspeicher, Wärmepumpen, Klimaanlagen und Wallboxen.</p>
          <div class="dir__actions">
            <a class="dir__btn" href="#richtung-${d.id}">Kostenlose Beratung</a>
            <a class="dir__link" href="#richtung-${d.id}">Energie-Quiz starten</a>
          </div>
          <ul class="dir__usps" aria-label="Unsere Leistungen">
            <li class="dir__rating"><span aria-hidden="true">★</span> 4,9 bei Google</li>
            <li>Kostenlose Beratung</li>
            <li>24/7 Monitoring</li>
            <li>Garantien von 10 bis 25 Jahren – je nach Produkt und Hersteller</li>
          </ul>
        </div>
        <figure class="dir__art">${house}
        </figure>
      </div>
    </div>

    <div class="dir__wrap">
      <div class="dir__section">
        <h3 class="dir__h3">Unsere Lösungen</h3>
        <ul class="dir__cards">
          <li class="dir__card"><h4>Photovoltaik</h4><span class="dir__kpi">bis zu 70 % Eigenstrom</span><p>Mehr eigene Energie das ganze Jahr über.</p></li>
          <li class="dir__card"><h4>Stromspeicher</h4><span class="dir__kpi">bis zu 85 % Eigenverbrauch</span><p>Nutzen Sie die Sonne auch abends und nachts.</p></li>
          <li class="dir__card"><h4>Wärmepumpe</h4><span class="dir__kpi">bis zu 75 % weniger Heizkosten</span><p>Energieeffizient heizen &amp; maximaler Komfort.</p></li>
        </ul>
      </div>
    </div>

    <div class="dir__band">
      <div class="dir__wrap">
        <dl class="dir__stats">
          <div><dt>Garantie – je nach Produkt und Hersteller</dt><dd>10–25<span>J.</span></dd></div>
          <div><dt>bis zu 80 % weniger Stromkosten</dt><dd>80<span>%</span></dd></div>
          <div><dt>Kompetente Fachberater</dt><dd>15<span>+</span></dd></div>
        </dl>
      </div>
    </div>

    <div class="dir__wrap">
      <div class="dir__section">
        <h3 class="dir__h3">Das sagen unsere Kunden</h3>
        <article class="dir__quote">
          <div class="media-ph" role="img" aria-label="Platzhalter für Kundenvideo (T1 · 16:9)">
            <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 16v16l13-8z" fill="currentColor"/></svg>
          </div>
          <blockquote>
            <p>„So eine Betreuung findet man selten am Bau: Nobil hört zu, geht auf jeden Wunsch ein und liefert eine Lösung, die rundum begeistert.“</p>
            <footer><strong>Kunde A.</strong> · Bobingen</footer>
            <ul class="dir__specs" aria-label="Anlage">
              <li>PV [[TODO: kWp]]</li><li>Speicher [[TODO: kWh]]</li><li>[[TODO: Jahr]]</li>
            </ul>
          </blockquote>
        </article>
      </div>

      <div class="dir__spec">
        <div>
          <h4>Farben</h4>
          <ul class="swatches">
            ${d.swatches.map(([n, hex]) => `<li><i style="--sw:${hex}"></i><b>${n}</b>${hex}</li>`).join('\n            ')}
          </ul>
          <ul class="contrasts" aria-label="Kontraste (WCAG)">
            ${d.pairs.map(([n, fg, bg]) => `<li><i style="--fg:${fg};--bg:${bg}">Aa</i>${n} <b>${ratio(fg, bg)} : 1</b></li>`).join('\n            ')}
          </ul>
        </div>
        <div class="typescale">
          <h4>Schrift</h4>
          <p class="t-display">Sonne für Ihr Zuhause</p>
          <p class="t-heading">Wärmepumpe &amp; Speicher</p>
          <p>Fließtext: Wir planen, installieren und betreuen Ihre Anlage – persönlich aus Augsburg.</p>
          <p class="t-meta">${d.type}</p>
        </div>
        <div>
          <h4>Elemente &amp; Bewegung</h4>
          <div class="dir__elements">
            <a class="dir__btn" href="#richtung-${d.id}">Angebot anfragen</a>
            <a class="dir__btn dir__btn--ghost" href="#richtung-${d.id}">Mehr erfahren</a>
            <a class="dir__link" href="#richtung-${d.id}">Textlink</a>
          </div>
          <p class="dir__motion">${d.motion}</p>
        </div>
      </div>
    </div>
  </section>`;

const html = `<!doctype html>
<html lang="de" translate="no">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Designrichtungen | Nobil Solar (Prototyp)</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/assets/icons/app/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/icons/app/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/assets/icons/app/apple-touch-icon.png"><link rel="manifest" href="/assets/icons/app/site.webmanifest">
  <link rel="stylesheet" href="/dist/main.css">
  <script type="module" src="/dist/main.js"></script>
</head>
<body>
  <!-- TEMPORARY comparison page for task 1.3 — delete after the direction is chosen. Generated markup is identical per direction. -->
  <main id="main" class="dirs">
    <div class="dirs__intro">
      <h1>Designrichtungen im Vergleich</h1>
      <p>Drei Richtungen mit identischem Inhalt – nur Farbe, Schrift, Form und Bewegung ändern sich.</p>
    </div>
    <nav class="dirs__nav" aria-label="Richtungen">
      ${dirs.map((d) => `<a href="#richtung-${d.id}">${d.name}</a>`).join('\n      ')}
    </nav>
${dirs.map(block).join('\n')}
  </main>
</body>
</html>
`;
fs.writeFileSync(out, html);
console.log('written', html.length);
