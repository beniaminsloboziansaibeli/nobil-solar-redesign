// One-off generator for prototype/hero.html — three hero variants on the A × B base (task 1.3).
import fs from 'node:fs';
import path from 'node:path';
import { heroA } from './hero-a.mjs';
import { heroB, heroC } from './heroes-bc.mjs';
const root = path.resolve(import.meta.dirname, '../..');
const label = (id, name, note) => `<div class="dir__label" id="${id}"><h2>${name}</h2><p>${note}</p></div>`;

const html = `<!doctype html>
<html lang="de" translate="no">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hero-Varianten | Nobil Solar (Prototyp)</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/assets/icons/app/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/icons/app/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/assets/icons/app/apple-touch-icon.png"><link rel="manifest" href="/assets/icons/app/site.webmanifest">
  <link rel="stylesheet" href="/dist/main.css">
  <script type="module" src="/dist/main.js"></script>
</head>
<body>
  <!-- TEMPORARY hero variants for task 1.3. Generated markup. -->
  <main id="main" class="dirs">
    <div class="dirs__intro">
      <h1>Hero-Varianten</h1>
      <p>Drei Ideen für den ersten Eindruck – fast weiß, Orange nur als Sonne. B ist der „Wow“-Vorschlag: einfach langsam scrollen.</p>
    </div>
    <nav class="dirs__nav" aria-label="Varianten">
      <a href="#hero-a">A „Video“</a><a href="#hero-b">B „Der Punkt wird zur Sonne“</a><a href="#hero-c">C „Live-Energie“</a><a href="/richtung-ab.html">← Leistungen &amp; Ideen</a>
    </nav>

    <div class="dir" data-direction="ab">
      ${label('hero-a', 'A „Video“', 'Gewählt (vorerst): Film über die ganze Breite, eckig, mit dem Panel wie bei EKD, das über den Film ragt.')}
      ${heroA('#hero-a')}

      ${label('hero-b', 'B „Der Punkt wird zur Sonne“', 'Der orange Punkt am Satzende wird beim Scrollen zur Sonne über dem Haus – die Module leuchten auf, die Energie beginnt zu fließen. Unser Logo-Punkt erzählt die Geschichte.')}
      ${heroB('#hero-b')}

      ${label('hero-c', 'C „Live-Energie“', 'Ein echtes Projektfoto, darauf schwebende Live-Werte wie in der App. Zeigt sofort: Ihr Haus produziert, speichert, spart.')}
      ${heroC('#hero-c')}
      <div style="height:30vh"></div>
    </div>
  </main>
</body>
</html>
`;
fs.writeFileSync(`${root}/prototype/hero.html`, html);
console.log('written', html.length);
