// Year-end promo window (tools/proto/promo.mjs, user 2026-11-26). When it shows:
//   desktop (≥ 64rem): once the visitor has scrolled past the hero AND ≥ 8 s after the page was opened, cookie choice or not — the card sits
//     bottom right, the consent banner bottom left; only if the two would overlap (narrow desktops) it waits for the cookie choice.
//   phones + tablets: AFTER the cookie choice (both sit at the bottom), once past the hero (≥ 4 s). No timer fallback any more.
//   offer-7-tage DRAFT 2026-11-27: before, desktop opened 8 s after load over the hero headline, phones after 10 s on the hero
//   (Google: dialogs should not obstruct the content users came for — SEO T-37). Phone card size unchanged (user 2026-11-27).
// Always: after „Schließen“ away for 3 hours (user 2026-11-27), never after `data-until`, never on the kombi pages.
// Look „card": opened without moving focus (non-modal, page stays usable, Esc closes). Look „modal": showModal() → focus trap,
// backdrop click closes. Prototype review: ?promo=card|modal (+ &style=dark|days|stage, &set=sigenergy|fronius) switches the look, ignores an earlier „Schließen".
// Without JS the <dialog> stays closed — the offer is extra, the pages do not depend on it.
import { readConsent } from './consent.js';

const KEY = 'nobil-promo';
const DESKTOP_DELAY = 8000; // desktop: ms after the page was opened
const DELAY = 4000; // phones: ms after the consent choice — and the visitor has scrolled past the hero
const QUIET = 3 * 60 * 60 * 1000; // after closing (or a click on its links): away for 3 hours (user 2026-11-27; was 7 days, 0, 1 day)
const DESKTOP = '(min-width: 64rem)'; // = the two-column card in promo.css

const closedRecently = () => {
  try { return Date.now() - Number(localStorage.getItem(KEY) || 0) < QUIET; } catch { return false; }
};
const remember = () => {
  try { localStorage.setItem(KEY, String(Date.now())); } catch { /* private mode: may show again next visit */ }
};

export default function init(dialog) {
  const params = new URLSearchParams(location.search);
  const review = params.get('promo');
  if (review === 'card' || review === 'modal') {
    const style = ['dark', 'days', 'stage'].includes(params.get('style')) ? params.get('style') : dialog.dataset.style;
    dialog.dataset.look = review;
    dialog.dataset.style = style;
    dialog.className = `promo promo--${review} promo--${style}${style === 'dark' ? ' on-dark' : ''}`;
    const set = params.get('set');
    if (set && dialog.querySelector(`[data-set="${CSS.escape(set)}"]`)) {
      for (const el of dialog.querySelectorAll('[data-set]')) el.hidden = el.dataset.set !== set;
    }
  }
  const until = Date.parse(`${dialog.dataset.until}T23:59:59`);
  // visitors from an ad (Google click ID or paid UTM) came for this page's own offer: no card competing with its CTA (docs/ADS.md)
  const fromAd = ['gclid', 'gbraid', 'wbraid'].some((key) => params.has(key)) || /^(cpc|ppc|paid|paidsearch)$/i.test(params.get('utm_medium') || '');
  if (document.body.classList.contains('kb') || Date.now() > until || (!review && (closedRecently() || fromAd))) return;

  const modal = dialog.dataset.look === 'modal';

  const close = () => {
    remember();
    dialog.close();
  };

  // would the card cover the visible consent banner? (card: fixed bottom right, its width from promo.css)
  const coversBanner = () => {
    const banner = document.getElementById('consent');
    if (!banner || banner.hidden) return false;
    const style = getComputedStyle(dialog);
    const left = innerWidth - parseFloat(style.right) - parseFloat(style.width);
    return modal || Number.isNaN(left) || banner.getBoundingClientRect().right > left;
  };

  const open = () => {
    // another window is open (menu drawer, consent settings) or the banner is in the way → wait until it is gone
    if (document.querySelector('dialog:modal') || coversBanner()) {
      setTimeout(open, DELAY / 2);
      return;
    }
    if (modal) dialog.showModal();
    else dialog.setAttribute('open', ''); // not show(): that would move focus away from what the visitor is doing
  };

  dialog.addEventListener('click', (event) => {
    if (event.target.closest('[data-promo-close]')) close();
    else if (event.target.closest('[data-promo-go]')) remember(); // link follows; do not show it again
    else if (modal && event.target === dialog) close(); // click on the backdrop
  });
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); close(); }); // Esc (modal)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dialog.open && !modal) close();
  });

  // <html class="is-at-hero"> comes from module header (IntersectionObserver on the first section)
  // only once past the hero: the card never sits on the headline people arrived for
  const start = (wait, since = Date.now()) => {
    const check = () => {
      const pastHero = !document.documentElement.classList.contains('is-at-hero');
      if (pastHero && Date.now() - since >= wait) open();
      else setTimeout(check, DELAY / 8);
    };
    check();
  };
  if (matchMedia(DESKTOP).matches) start(DESKTOP_DELAY, Date.now() - performance.now()); // ≥ 8 s from opening the page
  else if (readConsent()) start(DELAY);
  else document.addEventListener('nobil:consent', () => start(DELAY), { once: true });
}
