// Horizontal scroll-snap rail [data-rail-track]. Optional [data-rail="1|-1"] buttons scroll by one item and are
// disabled at either end. Without JS the track simply scrolls (touch, trackpad, keyboard).
// Optional: [data-rail-count] shows „01 / 06"; [data-rail-dots] gets one dot per reachable position (indicator only,
// built here so new cards need no extra markup).
// Optional autoplay: data-autoplay="6000" on the root (ms per item), optional [data-rail-toggle] pause button.
// Autoplay loops, pauses on hover / keyboard focus / touch / hidden tab / off-screen, restarts its clock after manual
// steps, stops for good when the user presses pause, and never starts under prefers-reduced-motion.
export default function init(root) {
  const track = root.querySelector('[data-rail-track]');
  const buttons = [...root.querySelectorAll('[data-rail]')];
  if (!track) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const step = () => {
    const item = track.firstElementChild;
    return item ? item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth;
  };
  const atEnd = () => track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  const count = root.querySelector('[data-rail-count]');
  const pad = (n) => String(n).padStart(2, '0');
  const update = () => {
    for (const button of buttons) {
      button.disabled = Number(button.dataset.rail) < 0 ? track.scrollLeft <= 2 : atEnd();
    }
    if (count) {
      const index = atEnd() ? track.children.length : Math.round(track.scrollLeft / step()) + 1;
      count.textContent = `${pad(index)} / ${pad(track.children.length)}`;
    }
  };
  const dots = root.querySelector('[data-rail-dots]');
  const positions = () => Math.max(1, Math.round((track.scrollWidth - track.clientWidth) / step()) + 1);
  const buildDots = () => {
    if (!dots) return;
    const n = positions();
    if (dots.children.length === n) return;
    dots.replaceChildren(...Array.from({ length: n }, () => document.createElement('span')));
    dots.hidden = n < 2;
  };
  const updateDots = () => {
    if (!dots) return;
    const active = atEnd() ? dots.children.length - 1 : Math.round(track.scrollLeft / step());
    [...dots.children].forEach((dot, i) => dot.classList.toggle('is-active', i === active));
  };

  const go = (dir) => track.scrollBy({ left: step() * dir, behavior: reduced ? 'auto' : 'smooth' });

  // ---------- autoplay ----------
  const delay = Number(root.dataset.autoplay) || 0;
  const toggle = root.querySelector('[data-rail-toggle]');
  let timer = 0;
  let stopped = reduced || !delay; // user pressed pause (or not allowed)
  const holds = new Set(); // temporary pauses: hover, focus, hidden, offscreen

  const tick = () => {
    if (atEnd()) track.scrollTo({ left: 0, behavior: reduced ? 'auto' : 'smooth' });
    else go(1);
  };
  const sync = () => {
    clearInterval(timer);
    const running = !stopped && holds.size === 0;
    root.classList.toggle('is-autoplaying', running);
    if (running) {
      timer = setInterval(tick, delay);
      // restart the progress line
      root.classList.remove('is-tick');
      void root.offsetWidth;
      root.classList.add('is-tick');
    }
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(stopped));
      toggle.setAttribute('aria-label', stopped ? 'Automatisches Abspielen starten' : 'Automatisches Abspielen anhalten');
    }
  };
  const hold = (reason, on) => { on ? holds.add(reason) : holds.delete(reason); sync(); };

  if (delay) {
    root.style.setProperty('--autoplay', `${delay}ms`);
    root.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hold('hover', true));
    root.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && hold('hover', false));
    root.addEventListener('focusin', (e) => e.target.matches(':focus-visible') && hold('focus', true));
    root.addEventListener('focusout', (e) => !root.contains(e.relatedTarget) && hold('focus', false));
    document.addEventListener('visibilitychange', () => hold('hidden', document.hidden));
    new IntersectionObserver(([entry]) => hold('offscreen', !entry.isIntersecting), { threshold: 0.25 }).observe(root);
    // touch / drag: hold while the finger is down, then give the user a full interval again
    track.addEventListener('pointerdown', () => hold('touch', true));
    addEventListener('pointerup', () => holds.has('touch') && hold('touch', false));
    addEventListener('pointercancel', () => holds.has('touch') && hold('touch', false));
    toggle?.addEventListener('click', () => { if (reduced) return; stopped = !stopped; sync(); });
  } else if (toggle) {
    toggle.hidden = true;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      go(Number(button.dataset.rail));
      if (delay) sync();
    });
  }
  track.addEventListener('scroll', () => { update(); updateDots(); }, { passive: true });
  addEventListener('resize', () => { update(); buildDots(); updateDots(); });
  update();
  buildDots();
  updateDots();
  if (toggle && reduced) toggle.hidden = true;
  sync();
}
