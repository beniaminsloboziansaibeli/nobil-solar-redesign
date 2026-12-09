// Shared markup: Hero B „Der Punkt wird zur Sonne" + Hero C „Live-Energie" (used by gen-hero.mjs and gen-ab.mjs).
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '../..');
const house = fs.readFileSync(`${root}/prototype/directions.html`, 'utf8').match(/<svg class="house"[\s\S]*?<\/svg>/)[0]
  .replace(/<circle class="halo"[^>]*\/>\s*<circle class="sun"[^>]*\/>/, '')
  .replace('<path class="grid"', '<polygon class="panel-glow" points="204.33,174.75 280.57,130.75 256.32,85.25 180.08,129.25"/>\n  <path class="grid"');

const usps = `<ul class="dir__usps" aria-label="Unsere Leistungen">
              <li class="dir__rating"><span aria-hidden="true">★</span> 4,9 bei Google</li>
              <li>Kostenlose Beratung</li><li>24/7 Monitoring</li><li>Garantien von 10 bis 25 Jahren – je nach Produkt und Hersteller</li>
            </ul>`;
const lead = 'Ganzheitliche Energielösungen aus einer Hand: Solaranlagen, Stromspeicher, Wärmepumpen, Klimaanlagen und Wallboxen.';

export const heroB = (anchor = '#') => `
      <section class="hx hx--sun" data-module="sunrise" aria-label="Hero B">
        <div class="hx-sticky">
          <div class="dir__wrap hx-sun__grid">
            <div class="hx-sun__text">
              <p class="dir__eyebrow">SHK &amp; Elektrotechnik aus Augsburg</p>
              <p class="dir__title">Ihr komplettes Energiesystem mit Solaranlage, Speicher und Wärmepumpe<span class="hx-dot">.</span></p>
              <p class="dir__lead">${lead}</p>
              <div class="dir__actions"><a class="dir__btn" href="${anchor}">Kostenlose Beratung</a><a class="dir__link" href="${anchor}">Energie-Quiz starten</a></div>
              ${usps}
            </div>
            <figure class="hx-sun__art">
              ${house}
              <span class="hx-target" aria-hidden="true"></span>
            </figure>
          </div>
          <span class="hx-sun" aria-hidden="true"></span>
          <span class="hx-hint" aria-hidden="true">Scrollen</span>
        </div>
      </section>`;

export const heroC = (anchor = '#') => `
      <section class="hx hx--live" aria-label="Hero C">
        <div class="dir__wrap hx-live__grid">
          <div>
            <p class="dir__eyebrow">SHK &amp; Elektrotechnik aus Augsburg</p>
            <p class="dir__title">Ihr komplettes Energiesystem mit Solaranlage, Speicher und Wärmepumpe.</p>
            <p class="dir__lead">${lead}</p>
            <div class="dir__actions"><a class="dir__btn" href="${anchor}">Kostenlose Beratung</a><a class="dir__link" href="${anchor}">Energie-Quiz starten</a></div>
            ${usps}
          </div>
          <figure class="hx-live__photo" role="img" aria-label="Platzhalter Projektfoto (H2 · 4:5) mit Beispielwerten">
            <span class="hx-proto">H2 · Projektfoto 4:5 (Platzhalter)</span>
            <span class="live-badge">Live · Beispielwerte</span>
            <div class="live-card live-card--a"><span class="k">Solar</span><span class="v">8,4 kW</span></div>
            <div class="live-card live-card--b"><span class="k">Speicher</span><span class="v">76 %</span><span class="bar"><i></i></span></div>
            <div class="live-card live-card--c"><span class="k">Haus</span><span class="v">2,1 kW</span></div>
          </figure>
        </div>
      </section>`;
