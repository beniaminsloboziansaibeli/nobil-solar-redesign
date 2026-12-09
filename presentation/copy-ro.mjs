// Romanian deck copy — same facts as copy-de.mjs. Screenshots stay German (the site is German only).
export default {
  lang: 'ro',
  docTitle: 'Noul nobil. — Concept de design pentru nobil-solar.de',
  brand: 'Noul nobil. · Concept de design',
  author: 'Concept & design: Slobozian-Saibeli Beniamin',
  date: 'Octombrie 2026',
  chapters: ['Înainte → După', 'Atitudine', 'Identitate', 'Momente', 'Paginile', 'De la vizită la cerere', 'Tehnic', 'Aprobare'],

  cover: { kicker: 'Concept de design · nobil-solar.de', pre: 'Noul' },

  glance: {
    eyebrow: 'Pe scurt',
    statement: 'Un site care pare la fel de calm și precis ca o instalație bună — și care îl conduce pe vizitator, pas cu pas, spre cerere.',
    facts: [['32', 'de pagini redesenate'], ['1', 'design system pentru toate paginile'], ['3', 'lățimi de ecran verificate pe pagină'], ['1,3 kB', 'JavaScript la prima încărcare']],
    toc: 'Cuprins',
  },

  start: {
    eyebrow: 'I · Înainte → După',
    title: 'O bază solidă. Cu mult potențial.',
    text: 'Site-ul actual are ce le lipsește multora: video-uri reale cu clienți, 4,9 stele pe Google și o regiune clară. Până acum, aceste atuuri se pierdeau în ansamblu.',
    caption: 'nobil-solar.de · stare octombrie 2026',
  },

  improve: {
    eyebrow: 'Ce îmbunătățim',
    title: 'Șase lucruri care fac diferența.',
    cols: ['Până acum', 'Nou'],
    rows: [
      ['Culoare', 'Portocaliu pe butoane, titluri și suprafețe — totul la fel de „tare“.', 'Portocaliul rămâne doar soarele: un singur accent, care ghidează privirea.'],
      ['Lizibilitate', 'Text alb pe portocaliu: contrast <b>2,8 : 1</b> — sub standardul WCAG.', 'Butonul principal alb pe grafit: contrast <b>16,3 : 1</b>.'],
      ['Pagina principală', '<b>14</b> secțiuni, unele repetate.', '<b>8</b> secțiuni — fiecare răspunde la o întrebare.'],
      ['Limbă', 'Germană, engleză și română amestecate, „du“ și „Sie“.', 'Peste tot germană, peste tot „Sie“.'],
      ['Protecția datelor', 'Google Fonts și tracking se încarcă înainte de consimțământ.', 'Font de pe serverul propriu, video doar după click, hartă proprie în loc de Google Maps.'],
      ['Viteză', 'jQuery, mai multe plugin-uri și reCAPTCHA (≈ 350 KB) pe fiecare pagină.', '<b>1,3 kB</b> JavaScript la prima încărcare — restul doar când e nevoie.'],
    ],
  },

  split: { before: 'Înainte', after: 'După', capBefore: 'Multe mesaje deodată.', capAfter: 'O frază. Un client real. Un pas următor.' },

  sun: {
    eyebrow: 'II · Atitudine',
    title: 'Punctul este soarele.',
    text: 'Punctul din logo devine singurul semn de accent al site-ului. Marchează ce e important — și nimic altceva.',
  },

  principles: {
    eyebrow: 'Patru principii',
    title: 'Simplu. Practic. Gândit.',
    items: [
      ['Claritate înaintea efectului', 'Fiecare secțiune răspunde la o întrebare. Ce nu ajută nu ajunge pe pagină.'],
      ['Calm și premium', 'Mult spațiu alb, un singur font, forme drepte, un singur accent.'],
      ['Onest și concret', 'Cifre reale, clienți reali, regiune reală. Nimic inventat.'],
      ['Făcut pentru oameni', 'Gândit întâi pentru telefon, ușor de citit, utilizabil și de la tastatură.'],
    ],
  },

  imagery: {
    eyebrow: 'Imagini',
    title: 'Lumină, case reale, tehnică pe înțeles.',
    text: 'Imagini generoase, cu cer liniștit și tehnică clară. Proiectele, echipa și clienții apar doar reali — fără poze stock cu instalații străine, fără oameni generați de AI.',
    caption: 'Imagini de servicii: ilustrative · Film și video-uri: clienți Nobil reali',
  },

  logo: {
    eyebrow: 'III · Identitate',
    title: 'Rafinat, nu reinventat.',
    text: 'Aceeași formă, aceleași culori, vectori curați — plus o versiune pentru suprafețe închise și o iconiță de aplicație.',
    labels: ['Standard', 'Pe fundal închis', 'Iconiță aplicație'],
    rules: ['Spațiu liber = diametrul punctului', 'Minimum 80 px pe ecran, 25 mm la tipar', 'Punctul este mereu portocaliu', 'Niciodată deformat, recolorat sau pe portocaliu'],
  },

  colors: {
    eyebrow: 'Culoare',
    title: 'Multă lumină. Un singur accent.',
    text: 'Toate culorile de text respectă WCAG AA. Portocaliul nu e niciodată suprafață, doar semn.',
    swatches: [
      ['Alb', '#FFFFFF', 'Fundal'],
      ['Gri deschis', '#F6F6F5', 'Câmpuri liniștite'],
      ['Grafit', '#1F2024', 'Text, butoane, scena închisă'],
      ['Gri', '#686A70', 'Text secundar'],
      ['Soare', '#EF7830', 'Accentul'],
      ['Text portocaliu', '#B04A12', 'Cifre cheie'],
    ],
    contrast: [['16,3 : 1', 'Grafit pe alb'], ['5,4 : 1', 'Gri pe alb'], ['5,5 : 1', 'Text portocaliu pe alb']],
  },

  type: {
    eyebrow: 'Tipografie',
    title: 'Un font. Ierarhie clară.',
    text: 'Geist — modern, tehnic, foarte lizibil. Eleganța vine din mărime și linie fină, nu din bold.',
    local: 'Încărcat de pe serverul propriu — nicio conexiune la Google.',
    specimen: [
      ['Display · Light', 'Ihr komplettes Energiesystem.'],
      ['Titlu · Light', 'Nobil Solar Lösungen'],
      ['Text · Regular', 'Ganzheitliche Energielösungen aus einer Hand: Solaranlagen, Stromspeicher, Wärmepumpen, Klimaanlagen und Wallboxen.'],
    ],
    weights: ['Light 300', 'Regular 400', 'Medium 500'],
  },

  form: {
    eyebrow: 'Formă & detalii',
    title: 'Drept, precis, calm.',
    text: 'Fără colțuri rotunjite, linii fine, un „+“ ca invitație la click. Rotund e doar ce e cu adevărat rotund: soarele.',
    labels: ['Butoane', 'Pe fundal închis', 'Plus & săgeți', 'Selecție', 'Câmp de text', 'Progres & etichetă', 'Întrebări & răspunsuri'],
  },

  wow: {
    eyebrow: 'IV · Momente',
    title: 'Un singur moment mare pe pagină. Restul rămâne calm.',
    tiles: [
      ['Pagina principală', 'Regiunea se aprinde din Augsburg'],
      ['Fotovoltaice', 'O zi cu instalația dvs. solară, în 3D'],
      ['Servicii', 'Fiecare serviciu cu scena lui'],
      ['Proiecte', 'Proiecte reale pe hartă'],
      ['Ghid', 'O cifră care rămâne în minte'],
      ['404', 'Soarele ca zero'],
    ],
    note: 'Fiecare animație respectă „mișcare redusă“ — conținutul rămâne mereu lizibil.',
  },

  hero: {
    eyebrow: 'V · Paginile — Pagina principală',
    title: 'Prima impresie: un client real.',
    text: 'În loc de poză stock, un film la un client Nobil. Deasupra, un panou cu cele mai importante motive — vizibile de la prima privire.',
    points: ['Un singur buton principal: „Kostenlose Beratung“', 'Telefonul mereu în capul paginii', '4,9 stele pe Google, vizibile imediat'],
  },

  explorer: {
    eyebrow: 'Pagina principală — Servicii',
    title: 'Șase servicii. O casă.',
    text: 'Un click pe „+“ arată serviciul alături: imagine, cifră cheie, link. Cine înțelege casa, înțelege sistemul.',
  },

  region: {
    eyebrow: 'Pagina principală — Moment wow',
    title: 'Regiunea se aprinde din Augsburg.',
    text: 'La scroll, punctele se răspândesc peste Bavaria și Baden-Württemberg. Fiecare pin portocaliu e un client real, cu video.',
  },

  structure: {
    eyebrow: 'Pagina principală — Structură',
    title: 'Opt secțiuni. Fiecare răspunde la o întrebare.',
    items: [
      ['Început', 'Cine este Nobil?'],
      ['Servicii', 'Ce primesc?'],
      ['Primul pas', 'Cum încep?'],
      ['Povestea clientului', 'Pe cine a ajutat?'],
      ['Regiune', 'Sunteți aproape de mine?'],
      ['Cifre', 'Pot avea încredere?'],
      ['Calcul de sistem', 'Ce se potrivește casei mele?'],
      ['FAQ & contact', 'Și dacă mai am întrebări?'],
    ],
  },

  day: {
    eyebrow: 'Fotovoltaice — Moment wow',
    title: 'O zi cu instalația dvs. solară.',
    text: 'La scroll, ziua trece peste casa 3D. Energia curge vizibil acolo unde e nevoie de ea.',
    stops: [
      ['La prânz', 'Economie', 'Curent solar pentru casă, baterie și pompa de căldură.'],
      ['După-amiaza', 'Mobilitate electrică', 'Mașina se încarcă din soarele propriu.'],
      ['Seara', 'Baterie', 'Bateria preia casa.'],
      ['Pană de curent', 'Siguranță', 'Curentul de urgență ține casa alimentată.'],
    ],
  },

  services: {
    eyebrow: 'Paginile de servicii',
    title: 'Un sistem. Opt pagini de servicii.',
    text: 'Aceeași structură clară, imagine proprie, cifre proprii — pentru toate cele șase servicii și paginile orașului München.',
    names: ['Fotovoltaice', 'Baterie', 'Pompă de căldură', 'Wallbox', 'Aer condiționat', 'Management energetic'],
  },

  stages: {
    eyebrow: 'Paginile de servicii — scenă proprie',
    title: 'Fiecare serviciu primește propriul moment.',
    tiles: [
      ['Baterie', 'Nivelul de încărcare de-a lungul zilei'],
      ['Pompă de căldură', 'Din aer și curent se face căldură'],
      ['Wallbox', 'Mașina se încarcă cu soare'],
      ['Aer condiționat', 'Confort 365 de zile pe an'],
      ['Management energetic', 'Controlat non-stop'],
      ['München', 'Proiecte și clienți locali'],
    ],
  },

  people: {
    eyebrow: 'Despre noi & contact',
    title: 'Oameni, adresă, un apel.',
    text: '„Despre noi“ arată echipa, partenerii și certificările. Contactul adună telefonul, WhatsApp și e-mailul pe o scenă închisă — formularul e chiar alături.',
    labels: ['Despre noi', 'Contact'],
  },

  projects: {
    eyebrow: 'Proiecte',
    title: 'Instalații reale. Pe hartă.',
    text: 'Fiecare proiect e un pin în Bavaria sau Baden-Württemberg. Un click deschide locul, citatul și video-ul clientului.',
    labels: ['Lista de proiecte', 'Proiect individual'],
  },

  guide: {
    eyebrow: 'Ghid (Ratgeber)',
    title: 'O cifră care rămâne în minte.',
    text: 'Fiecare articol primește cifra lui cheie — din propriul text. În articol ghidează bara de capitole, cuprinsul și soarele ca progres de lectură.',
    labels: ['Listă', 'Articol'],
  },

  mobile: {
    eyebrow: 'Mobil',
    title: 'Gândit întâi pentru telefon.',
    text: 'Fiecare pagină e verificată la 375, 768 și 1440 px — fără scroll lateral, cu zone mari de atingere.',
    names: ['Pagina principală', 'Fotovoltaice', 'Calcul de sistem', 'Contact', 'Ghid'],
  },

  funnel: {
    eyebrow: 'VI · De la vizită la cerere',
    title: 'Fiecare pas duce spre cerere.',
    steps: [
      ['Sosire', 'Mesaj clar, un buton principal, telefonul sus.'],
      ['Înțelegere', 'Exploratorul casei și paginile de servicii explică sistemul.'],
      ['Încredere', 'Video-uri cu clienți, 4,9 stele, regiune și cifre.'],
      ['Prima întrebare', 'Calculul de sistem începe direct pe pagină.'],
      ['Cerere', 'Cinci pași scurți, răspunsurile se păstrează.'],
      ['Mulțumim', 'Confirmare clară și pașii următori.'],
    ],
    note: 'Telefonul și WhatsApp sunt la îndemână pe fiecare pagină.',
  },

  trust: {
    eyebrow: 'Încredere',
    title: 'Încrederea vine din cifre reale.',
    numbers: [['4,9', 'rating pe Google'], ['600+', 'instalații realizate'], ['80 %', 'costuri mai mici la curent', 'până la'], ['15+', 'experți în echipă']],
    facts: ['6 video-uri reale cu clienți', '15 producători parteneri', 'Garanții de producător de la 15 ani', 'Ofertă în maximum o zi lucrătoare'],
    note: 'Toate cifrele provin de pe site-ul actual — nimic inventat.',
  },

  tech: {
    eyebrow: 'VII · Tehnic',
    title: 'Rapid, accesibil, discret cu datele.',
    cols: [
      ['Performanță', ['1,3 kB JavaScript la prima încărcare', '≈ 40 kB CSS — buget 60 kB', 'Deplasare de layout ≤ 0,01 — țintă sub 0,05', '3D și video se încarcă doar la nevoie']],
      ['Protecția datelor', ['Font de pe serverul propriu', 'YouTube doar după click (youtube-nocookie)', 'Hartă proprie în loc de Google Maps', 'Tracking doar după consimțământ — în WordPress']],
      ['SEO & accesibilitate', ['Toate adresele (URL-urile) rămân la fel', 'Un singur H1 pe pagină, titluri ordonate', 'Texte alt în germană, contrast WCAG AA', 'Tastatură și „mișcare redusă“ suportate']],
    ],
    note: 'Verificat automat: 22 de pagini × 4 rulări (375, 768, 1440 px și mișcare redusă) — fără erori.',
  },

  next: {
    eyebrow: 'Aprobare',
    title: 'Cu aprobarea dvs., trecem la implementare.',
    steps: [
      ['Gata', 'Concept & prototip', 'Design system și 32 de pagini ca prototip interactiv.'],
      ['Urmează', 'WordPress', 'Temă nouă „nobil-v2“ cu aceleași conținuturi și adrese. Tema veche rămâne ca plan de rezervă.'],
      ['Apoi', 'Test & lansare', 'Toate dispozitivele și browserele, formulare, protecția datelor — lansare cu backup complet.'],
    ],
    needsTitle: 'De ce avem nevoie de la Nobil',
    needs: ['Fotografii reale cu proiecte și echipa', 'Rolurile din echipă și datele fiecărui proiect (kWp, baterie)', 'Aprobarea textelor noi (marcate cu „NEU“)', 'Datele obligatorii pentru Impressum (conducerea firmei)'],
  },

  back: { thanks: 'Mulțumesc' },
};
