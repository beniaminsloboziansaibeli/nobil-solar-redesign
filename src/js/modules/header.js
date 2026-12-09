// Site header: scrolled state, „Leistungen" mega menu (disclosure: click, Esc, click outside, focus leaving),
// mobile drawer (<dialog>.showModal → focus trap + Esc). Without JS: mega opens on hover/focus, menu link → footer.
export default function init(header) {
  header.classList.add('is-enhanced');

  // scrolled state (solid bar once the page moved)
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // <html class="is-at-hero"> while most of the first section is in view (WordPress: the WhatsApp button waits below the hero)
  const hero = document.querySelector('#main > :first-child');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => document.documentElement.classList.toggle('is-at-hero', entry.isIntersecting), {
      rootMargin: '-30% 0px 0px 0px',
    }).observe(hero);
  }

  // mega menu
  const toggle = header.querySelector('[data-mega-toggle]');
  const panel = header.querySelector('[data-mega]');
  if (toggle && panel) {
    const setOpen = (open, { focusToggle = false } = {}) => {
      toggle.setAttribute('aria-expanded', String(open));
      header.classList.toggle('is-mega-open', open);
      if (!open && focusToggle) toggle.focus();
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('is-mega-open')) setOpen(false, { focusToggle: true });
    });
    document.addEventListener('click', (event) => {
      if (!toggle.parentElement.contains(event.target)) setOpen(false);
    });
    toggle.parentElement.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !toggle.parentElement.contains(event.relatedTarget)) setOpen(false);
    });
  }

  // mobile drawer
  const drawer = document.querySelector('[data-drawer]');
  const opener = header.querySelector('[data-drawer-open]');
  if (drawer && opener && typeof drawer.showModal === 'function') {
    opener.setAttribute('role', 'button');
    opener.setAttribute('aria-haspopup', 'dialog');
    opener.setAttribute('aria-controls', drawer.id);
    opener.setAttribute('aria-expanded', 'false');
    opener.addEventListener('click', (event) => {
      event.preventDefault();
      drawer.showModal();
      opener.setAttribute('aria-expanded', 'true');
    });
    drawer.addEventListener('close', () => opener.setAttribute('aria-expanded', 'false'));
    // „Cookie-Einstellungen" in the drawer: close the menu first, the consent dialog then opens on its own
    drawer.addEventListener('click', (event) => {
      if (event.target.closest('[data-consent-open]')) drawer.close();
    });
    // the page you are on (WordPress marks it server-side)
    drawer.querySelectorAll('a[href]').forEach((link) => {
      if (link.origin === window.location.origin && link.pathname === window.location.pathname && link.pathname !== '/') {
        link.setAttribute('aria-current', 'page');
      }
    });
    // folding group („Leistungen" in variant C): open without JS, folded once enhanced, opens on its own on a service page
    drawer.querySelectorAll('[data-mnav-fold]').forEach((button) => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (!panel) return;
      const setOpen = (open) => {
        button.setAttribute('aria-expanded', String(open));
        panel.hidden = !open;
      };
      setOpen(Boolean(panel.querySelector('[aria-current]')));
      button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
    });
    drawer.querySelector('[data-drawer-close]')?.addEventListener('click', () => drawer.close());
    // click on the backdrop closes
    drawer.addEventListener('click', (event) => {
      if (event.target === drawer) drawer.close();
    });
    // close when the viewport grows to the desktop navigation
    window.matchMedia('(min-width: 60rem)').addEventListener('change', (event) => {
      if (event.matches && drawer.open) drawer.close();
    });
  }
}
