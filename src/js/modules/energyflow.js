// Energy flow on the house (service pages — the page's wow, DESIGN §7c). Every stop [data-ef-step] carries its scene
// state: data-flows (ids of [data-flow] paths that run), data-sun (high | low | down) and data-grid-off (power cut).
//   .ef--scroll  the stop crossing the middle of the viewport is active (IntersectionObserver — no GSAP needed)
//   .ef--tabs    buttons [data-ef-pick] switch the stops, one visible at a time
// Stops may carry data-level / data-state (Stromspeicher: battery charge, illustrative).
// Without JS the stage shows stop 1 (set in the HTML) and all stops are a plain list. Motion = CSS transitions only,
// switched off under prefers-reduced-motion (the state still changes, instantly).
export default function init(root) {
  const stops = [...root.querySelectorAll('[data-ef-step]')];
  const flows = [...root.querySelectorAll('[data-flow]')];
  const times = [...root.querySelectorAll('[data-ef-time]')];
  const picks = [...root.querySelectorAll('[data-ef-pick]')];
  // parts of the house (markers, 3D labels, legend rows) → active when energy flows through them in this stop,
  // numbered 1…n in a row (no gaps)
  const LABEL_FLOWS = { pv: /^pv-/, inverter: /./, battery: /batt/, wallbox: /car/, grid: /grid/, hp: /hp/ };
  const marked = [...root.querySelectorAll('[data-label]')];
  const partOrder = [...new Set(marked.map((el) => el.dataset.label))];
  if (!stops.length) return;
  let current;

  const set = (id) => {
    if (id === current) return;
    current = id;
    const active = stops.find((stop) => stop.dataset.efStep === id);
    const on = active.dataset.flows.split(' ');
    root.dataset.sun = active.dataset.sun;
    root.dataset.flows = active.dataset.flows; // read by module house3d
    root.toggleAttribute('data-grid-off', active.hasAttribute('data-grid-off'));
    if (active.dataset.level) setLevel(Number(active.dataset.level), active.dataset.state); // battery / car charge
    else if (active.dataset.state) root.querySelector('[data-state-out]')?.replaceChildren(active.dataset.state); // hub
    for (const flow of flows) flow.classList.toggle('is-on', on.includes(flow.dataset.flow));
    for (const time of times) time.classList.toggle('is-active', time.dataset.efTime === id);
    for (const stop of stops) {
      stop.classList.toggle('is-active', stop === active);
      if (picks.length) stop.hidden = stop !== active;
    }
    for (const pick of picks) pick.setAttribute('aria-pressed', String(pick.dataset.efPick === id));
    const activeParts = partOrder.filter((part) => on.some((f) => LABEL_FLOWS[part]?.test(f)));
    for (const el of marked) {
      const n = activeParts.indexOf(el.dataset.label) + 1;
      el.classList.toggle('is-active', n > 0);
      if (!n) continue;
      if (el.matches('li')) el.firstElementChild.textContent = n; else el.dataset.n = n;
    }
  };

  // battery stage: the fill follows --level (CSS transition on transform), the number runs to the new value
  const levelOut = root.querySelector('[data-level-out]');
  const stateOut = root.querySelector('[data-state-out]');
  let shown = levelOut ? Number(levelOut.textContent) : 0;
  let run = 0;
  function setLevel(level, state) {
    root.style.setProperty('--level', String(level / 100));
    if (stateOut) stateOut.textContent = state;
    if (!levelOut) return;
    const from = shown, start = performance.now(), id = ++run;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = (now) => {
      if (id !== run) return;
      const t = calm ? 1 : Math.min(1, (now - start) / 900);
      shown = Math.round(from + (level - from) * (1 - (1 - t) ** 3));
      levelOut.textContent = String(shown);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  root.classList.add('is-enhanced');

  if (picks.length) {
    for (const pick of picks) pick.addEventListener('click', () => set(pick.dataset.efPick));
  } else {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) set(entry.target.dataset.efStep);
    }, { rootMargin: '-50% 0px -40% 0px' });
    for (const stop of stops) observer.observe(stop);
  }

  set(stops[0].dataset.efStep);
}
