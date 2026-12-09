// Own consent banner (no third-party CMP). The choice lives in localStorage („nobil-consent", 12 months):
// { v: 2, spam, stats, [ads], at: ISO date }. v 2 (2026-11-28) added „stats" (Google Analytics); a stored v 1 choice is no longer valid.
// „ads" (Google Ads, „Marketing", 2026-12-04) exists only while the theme has an Ads ID (data-ads on the banner): then a stored choice
// without „ads" is asked again once — visitors are never counted as agreeing to a purpose the banner did not list.
// Without a valid choice the banner shows (not on the prototype kombi pages). Module analytics loads the Google tag (apply()).
// „Alle akzeptieren" and „Nur notwendige" are equal buttons; „Einstellungen" and the footer „Cookie-Einstellungen" open the
// dialog. Other code reads window.nobilConsent.get() / readConsent() or listens for the „nobil:consent" event (module form loads
// reCAPTCHA only when spam === true and saves the consent itself via „Zustimmen und senden"). Without JS nothing optional is
// ever loaded, so the banner is not needed. An inline script right after the banner (consent.php / tools/proto/home.mjs) unhides it
// with the first paint using the same check (needsChoice); keep both in sync.
import { apply as applyTags, adsSettings, clearCookies } from './analytics.js';

const KEY = 'nobil-consent';
const VERSION = 2;
const MAX_AGE = 365 * 24 * 60 * 60 * 1000;

export const readConsent = () => {
  try {
    const value = JSON.parse(localStorage.getItem(KEY));
    return value && value.v === VERSION && Date.now() - Date.parse(value.at) < MAX_AGE ? value : null;
  } catch { return null; }
};

const needsChoice = (current) => !current || (Boolean(adsSettings()) && !('ads' in current));

// choice: { spam?, stats?, ads? } — missing keys keep the stored value (e.g. „Zustimmen und senden" in a form sets only spam)
export const saveConsent = (choice) => {
  const before = readConsent() || {};
  const value = { v: VERSION, spam: choice.spam ?? Boolean(before.spam), stats: choice.stats ?? Boolean(before.stats) };
  if (adsSettings()) value.ads = choice.ads ?? Boolean(before.ads);
  value.at = new Date().toISOString();
  try { localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* private mode: ask again next time */ }
  // withdrawn: delete Google's cookies of that purpose; if its script already runs (reCAPTCHA in module form, or the Google tag),
  // reload so it does not keep running on this page
  const lostStats = Boolean(before.stats) && !value.stats;
  const lostAds = Boolean(before.ads) && !value.ads;
  if (lostStats || lostAds) clearCookies({ stats: lostStats, ads: lostAds });
  if ((!value.spam && document.querySelector('script[src*="recaptcha/api.js"]'))
    || ((lostStats || lostAds) && document.querySelector('script[src*="googletagmanager.com/gtag/js"]'))) {
    location.reload();
    return;
  }
  applyTags(value);
  const banner = document.getElementById('consent');
  if (banner) banner.hidden = true;
  document.dispatchEvent(new CustomEvent('nobil:consent', { detail: value }));
};

export default function init(banner) {
  const dialog = document.getElementById('consent-dialog');
  const boxes = { spam: '[data-consent-spam]', stats: '[data-consent-stats]', ads: '[data-consent-ads]' };
  for (const key of Object.keys(boxes)) boxes[key] = dialog?.querySelector(boxes[key]);
  const all = (on) => ({ spam: on, stats: on, ads: on });
  const fromBoxes = () => Object.fromEntries(Object.entries(boxes).filter(([, box]) => box).map(([key, box]) => [key, box.checked]));
  const open = () => {
    if (!dialog) return;
    const current = readConsent() || {};
    for (const [key, box] of Object.entries(boxes)) if (box) box.checked = Boolean(current[key]);
    dialog.showModal();
  };

  window.nobilConsent = { get: readConsent, open };

  banner.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-consent]')?.dataset.consent;
    if (choice) saveConsent(all(choice === 'all'));
  });
  dialog?.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-consent]')?.dataset.consent;
    if (choice) saveConsent(choice === 'all' ? all(true) : fromBoxes());
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-consent-open], .site-footer__consent')) open();
  });

  const current = readConsent() || {};
  applyTags(current);
  // no consent (or withdrawn on an earlier visit): remove Google cookies left over
  if (!current.stats || !current.ads) clearCookies({ stats: !current.stats, ads: !current.ads });
  if (needsChoice(readConsent()) && !document.body.classList.contains('kb')) banner.hidden = false;
}
