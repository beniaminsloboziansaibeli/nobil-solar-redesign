// Click-to-select switcher: buttons [data-switch="id"] reveal the matching [data-panel="id"] (one at a time).
// Optional data-x / data-y on a button are copied to the root as --x / --y (e.g. to move the sun along its path).
// [data-step="1|-1"] buttons go to the next/previous item; a horizontal swipe on a [data-swipe] element does the same. Without JS every panel stays visible as a plain list.
// The first click by the visitor adds .is-used to the root (e.g. to stop the hotspot pulse).
// data-start="none" on the root: no item selected at first; clicking the selected button again deselects it (hotspots).
// Optional autoplay: data-autoplay="5000" on the root (ms per item). Loops, pauses on hover / keyboard focus / hidden tab /
// off-screen, restarts its clock after a manual pick, stops for good when a video starts ([data-yt]), never runs under
// prefers-reduced-motion. No pause button (user 2026-10-25).
export default function init(root) {
  const buttons = [...root.querySelectorAll('[data-switch]')];
  const panels = [...root.querySelectorAll('[data-panel]')];
  if (!buttons.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const select = (id) => {
    for (const button of buttons) {
      const active = button.dataset.switch === id;
      button.setAttribute('aria-pressed', String(active));
      if (active && button.dataset.x) {
        root.style.setProperty('--x', button.dataset.x);
        root.style.setProperty('--y', button.dataset.y);
      }
    }
    for (const panel of panels) panel.hidden = panel.dataset.panel !== id;
  };

  const current = () => buttons.findIndex((button) => button.getAttribute('aria-pressed') === 'true');
  const nextIndex = (dir) => (current() + dir + buttons.length) % buttons.length;

  // ---------- autoplay ----------
  const delay = Number(root.dataset.autoplay) || 0;
  let timer = 0;
  let stopped = reduced || !delay; // a started video stops it for good
  const holds = new Set(); // temporary pauses: hover, focus, hidden, offscreen

  // the next panel's lazy picture is fetched one item ahead, so it never pops in
  const preload = () => {
    const img = panels.find((p) => p.dataset.panel === buttons[nextIndex(1)].dataset.switch)?.querySelector('img[loading="lazy"]');
    if (img) img.loading = 'eager';
  };
  const sync = () => {
    clearInterval(timer);
    const running = !stopped && holds.size === 0;
    root.classList.toggle('is-autoplaying', running);
    if (running) {
      timer = setInterval(() => { select(buttons[nextIndex(1)].dataset.switch); restartLine(); preload(); }, delay);
      restartLine();
      preload();
    }
  };
  // restart the progress line on the active button
  const restartLine = () => {
    root.classList.remove('is-tick');
    void root.offsetWidth;
    root.classList.add('is-tick');
  };
  const hold = (reason, on) => { on ? holds.add(reason) : holds.delete(reason); sync(); };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-switch], [data-step]')) root.classList.add('is-used');
    if (delay && !stopped && event.target.closest('[data-yt]')) { stopped = true; sync(); }
  });
  // data-start="none" (hotspots): nothing open at first, a second click on the open point closes it again
  const closable = root.dataset.start === 'none';
  for (const button of buttons) {
    button.addEventListener('click', () => {
      select(closable && button.getAttribute('aria-pressed') === 'true' ? null : button.dataset.switch);
      if (delay) sync();
    });
  }
  for (const step of root.querySelectorAll('[data-step]')) {
    step.addEventListener('click', () => {
      const next = nextIndex(Number(step.dataset.step));
      select(buttons[next].dataset.switch);
      buttons[next].focus();
      if (delay) sync();
    });
  }

  // swipe: touch only, horizontal moves clearly wider than tall (vertical page scroll stays untouched)
  for (const area of [root, ...root.querySelectorAll('[data-swipe]')].filter((el) => el.matches('[data-swipe]'))) {
    let x0 = 0;
    let y0 = 0;
    area.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    area.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      root.classList.add('is-used');
      select(buttons[nextIndex(dx < 0 ? 1 : -1)].dataset.switch);
      if (delay) sync();
    }, { passive: true });
  }

  if (delay && !reduced) {
    root.style.setProperty('--autoplay', `${delay}ms`);
    root.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hold('hover', true));
    root.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && hold('hover', false));
    root.addEventListener('focusin', (e) => e.target.matches(':focus-visible') && hold('focus', true));
    root.addEventListener('focusout', (e) => !root.contains(e.relatedTarget) && hold('focus', false));
    document.addEventListener('visibilitychange', () => hold('hidden', document.hidden));
    new IntersectionObserver(([entry]) => hold('offscreen', !entry.isIntersecting), { threshold: 0.25 }).observe(root);
  }

  root.classList.add('is-enhanced');
  select(closable ? null : buttons[0].dataset.switch);
  sync();
}
