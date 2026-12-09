// Shared markup: Hero A „Video" + EKD-like panel (used by gen-hero.mjs and gen-ab.mjs).
const lead = 'Ganzheitliche Energielösungen aus einer Hand: Solaranlagen, Stromspeicher, Wärmepumpen, Klimaanlagen und Wallboxen.';
const pic = (name, w, h, alt, cls = '') => `<picture${cls}><source srcset="/assets/images/${name}.avif" type="image/avif"><img src="/assets/images/${name}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy"></picture>`;
const phoneSvg = `<svg viewBox="0 0 120 120" aria-hidden="true">
  <path class="ln" d="M60 22V50M60 50 24 76M60 50 96 76M60 50v40"/>
  <path class="fl" d="M60 22V50 M60 50 24 76"/>
  <circle class="nd" cx="60" cy="18" r="9"/><circle class="sn" cx="60" cy="18" r="4"/>
  <circle class="nd" cx="60" cy="50" r="11"/><path class="ic" d="M53 53l7-7 7 7v5H53z"/>
  <circle class="nd" cx="22" cy="80" r="9"/><rect class="ic" x="18" y="75" width="8" height="10" rx="1"/>
  <circle class="nd" cx="98" cy="80" r="9"/><path class="ic" d="M95 75h5l-2 4h3l-5 7 1-5h-3z"/>
  <circle class="nd" cx="60" cy="96" r="9"/><path class="ic" d="M56 92h8v6h-8z"/>
</svg>`;

export const heroA = (anchor = '#') => `
      <section class="hx hx--video" aria-label="Hero">
        <div class="hx-video">
          <div class="hx-video__media" role="img" aria-label="Platzhalter Hero-Video (V1 · 16:9, stumm, Schleife)"></div>
          <span class="hx-proto">V1 · Video 16:9 (Platzhalter)</span>
          <div class="hx-video__content">
            <p class="dir__eyebrow">SHK &amp; Elektrotechnik aus Augsburg</p>
            <p class="dir__title">Ihr komplettes Energiesystem mit Solaranlage, Speicher und Wärmepumpe.</p>
            <p class="dir__lead">${lead}</p>
            <div class="dir__actions"><a class="dir__btn" href="${anchor}">Kostenlose Beratung</a><a class="hx-play" href="${anchor}">Film ansehen</a></div>
          </div>
        </div>
      </section>
      <div class="hx-panel-wrap">
        <div class="hx-panel">
          <div class="hx-tile hx-tile--komp">
            <h3>Komponenten führender Hersteller</h3>
            <p>Viessmann, Bosch, BYD, Fronius u. v. m.</p>
            ${pic('products/fronius-reserva', 1200, 1200, 'Fronius Reserva Batteriespeicher')}
          </div>
          <div class="hx-tile hx-tile--kost">
            <span class="huge"><small>bis zu </small>80<small>%</small></span>
            <h3>weniger Stromkosten</h3>
            <p>Unsere Kunden sparen bis zu 80 % ihrer Stromkosten durch Eigenproduktion.</p>
          </div>
          <div class="hx-tile hx-tile--app">
            <h3>Intelligent gesteuert</h3>
            <p>24/7 Monitoring</p>
            <div class="phone">${phoneSvg}</div>
          </div>
          <div class="hx-tile hx-tile--trust">
            <div><span class="big">4,9</span> <span class="stars" aria-hidden="true">★★★★★</span><p>Bewertung bei Google</p></div>
            <div class="badges">${pic('trust/hwk-schwaben', 420, 197, 'Handwerkskammer für Schwaben')}${pic('trust/swisswatt-gold-partner', 436, 141, 'SwissWatt One AG Gold Partner')}</div>
          </div>
          <div class="hx-tile hx-tile--hand">
            <span class="big">Alles aus einer Hand.</span>
            <p>Beratung, Planung, Installation und Wartung – alles von uns. Ihr Angebot erhalten Sie innerhalb von 1–2 Werktagen.</p>
            <a class="dir__link" href="${anchor}">Systemberechnung starten</a>
          </div>
        </div>
      </div>`;
