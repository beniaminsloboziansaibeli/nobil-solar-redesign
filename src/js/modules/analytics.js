// Google tag for Google Analytics 4 („Statistik") and Google Ads („Marketing") — loaded ONLY after consent (module consent),
// Consent Mode v2 „Basic". No Clarity, no GTM.
// GA4 (owner decision 2026-11-28): only on the live host; no Google signals, no ad personalisation from the GA4 side. Events keep the
// names of the old site's GTM setup so the GA4 history continues:
//   click_phone (tel: link), whatsapp (wa.me / api.whatsapp.com link), click_email (mailto: link),
//   thanks_page (page /vielen-dank/ = a form or the Systemberechnung was sent; CF7 redirects there only on „mail_sent").
// Google Ads (user 2026-12-04, docs/ADS.md): only when the theme prints an Ads ID on the consent banner (data-ads = AW-…, data-ads-labels
// = JSON { quiz, kontakt, tel, whatsapp, mail }, settings Nobil → Tracking) AND the visitor agreed to „Marketing". Then: conversions
// on form success (module form → conversion()) and on tel / WhatsApp / e-mail clicks, enhanced conversions (e-mail + phone, hashed by gtag).
// Without consent for a purpose every signal of it stays „denied" (Consent Mode defaults + ads_data_redaction): the GA4 property's
// own Ads link cannot add ads cookies, audiences or conversions (live audit 2026-11-28, SEO LOG).
// Revoking after the script loaded: consent.js deletes the cookies of that purpose (clearCookies) and reloads the page.
const ID = 'G-XXXXXXXXXX'; // GA4 measurement ID (placeholder in the public copy)
const LIVE = ['nobil-solar.de', 'www.nobil-solar.de'];
const WAIT = 800; // ms a form conversion may hold the redirect to /vielen-dank/

let loaded = false;
let consent = {};
const configured = { ga: false, ads: false };
let settings;

// Ads ID + conversion labels from the consent banner (null = Google Ads not set up → no „Marketing" category)
export const adsSettings = () => {
  if (settings !== undefined) return settings;
  const el = document.getElementById('consent');
  const id = /^AW-\d+$/.test(el?.dataset.ads || '') ? el.dataset.ads : '';
  let labels = {};
  try { labels = JSON.parse(el?.dataset.adsLabels || '{}') || {}; } catch { /* broken JSON: no conversions */ }
  settings = id ? { id, labels } : null;
  return settings;
};

// Consent withdrawn (or never given): delete what Google stored on this site — stats: _ga / _ga_…, ads: _gcl_… (+ _gcl_ls storage)
export const clearCookies = ({ stats = true, ads = true } = {}) => {
  const match = (name) => (stats && (name === '_ga' || name.startsWith('_ga_'))) || (ads && name.startsWith('_gcl_'));
  const parts = location.hostname.split('.');
  const domains = ['', ...parts.slice(0, -1).map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
    if (match(name)) for (const domain of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
  }
  try { for (const key of Object.keys(localStorage)) if (match(key)) localStorage.removeItem(key); } catch { /* no storage */ }
};

const gtag = (...args) => window.gtag?.(...args);

// Ads conversion for one kind (quiz | kontakt | tel | whatsapp | mail); resolves when Google confirmed it or after WAIT ms
export function conversion(kind, user) {
  const s = adsSettings();
  const label = configured.ads && consent.ads && s?.labels[kind];
  if (!label) return Promise.resolve();
  if (user) {
    const data = {};
    const email = String(user.email || '').trim().toLowerCase();
    const phone = e164(user.tel);
    if (email) data.email = email;
    if (phone) data.phone_number = phone;
    if (email || phone) gtag('set', 'user_data', data);
  }
  return new Promise((resolve) => {
    setTimeout(resolve, WAIT);
    gtag('event', 'conversion', { send_to: `${s.id}/${label}`, event_callback: resolve });
  });
}

const onClick = (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  const kind = href.startsWith('tel:') ? 'tel' : href.startsWith('mailto:') ? 'mail' : /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? 'whatsapp' : '';
  if (!kind) return;
  if (configured.ga && consent.stats) {
    const where = { link_location: link.closest('header, footer, [data-module="promo"], .contact-panel, main')?.tagName.toLowerCase() || 'page' };
    gtag('event', { tel: 'click_phone', mail: 'click_email', whatsapp: 'whatsapp' }[kind], { ...where, send_to: ID });
  }
  conversion(kind);
};

const signals = (c, ads) => {
  const ad = ads ? 'granted' : 'denied';
  return { analytics_storage: c.stats ? 'granted' : 'denied', ad_storage: ad, ad_user_data: ad, ad_personalization: ad };
};

// Called by module consent with every stored or new choice ({ stats, ads }). Loads gtag.js once, at the first choice that needs it.
export function apply(c) {
  const ads = adsSettings();
  const wantGa = Boolean(c.stats) && LIVE.includes(location.hostname);
  const wantAds = Boolean(c.ads) && Boolean(ads);
  if (!loaded && !wantGa && !wantAds) return;
  consent = c;
  if (!loaded) {
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); }; // gtag needs the arguments object itself
    window.gtag('consent', 'default', signals({ stats: false }, false));
    window.gtag('set', 'ads_data_redaction', true);
    window.gtag('js', new Date());
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${wantGa ? ID : ads.id}`;
    document.head.append(script);
    document.addEventListener('click', onClick, { capture: true });
  }
  gtag('consent', 'update', signals(c, wantAds));
  if (wantGa && !configured.ga) {
    configured.ga = true;
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    if (location.pathname.replace(/\/+$/, '') === '/vielen-dank') gtag('event', 'thanks_page', { send_to: ID });
  }
  if (wantAds && !configured.ads) {
    configured.ads = true;
    gtag('config', ads.id, { allow_enhanced_conversions: true });
  }
}

// German numbers as typed („0821 …", „+49 …", „0049 …") → E.164 for enhanced conversions; '' if unclear
function e164(value) {
  const raw = String(value || '').trim();
  const digits = raw.replace(/\D+/g, '');
  if (!digits) return '';
  if (raw.startsWith('+')) return `+${digits}`;
  if (digits.startsWith('00')) return `+${digits.slice(2)}`;
  if (digits.startsWith('0')) return `+49${digits.slice(1)}`;
  return '';
}
