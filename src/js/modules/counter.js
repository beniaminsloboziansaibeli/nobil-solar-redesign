// Count-up for key figures: every [data-count] inside the root counts from 0 to the number already written in the
// HTML (de-DE format, e.g. „1.200") once it is half visible. Skipped under prefers-reduced-motion.
export default function init(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const format = new Intl.NumberFormat('de-DE');
  const items = [...root.querySelectorAll('[data-count]')].map((el) => {
    const target = Number(el.textContent.replace(/\./g, '').replace(',', '.'));
    el.style.minWidth = `${el.textContent.length}ch`; // reserve the final width — no layout shift while counting
    return { el, target };
  }).filter(({ target }) => Number.isFinite(target));

  const run = ({ el, target }) => {
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      el.textContent = format.format(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const item = items.find(({ el }) => el === entry.target);
      if (item) run(item);
    }
  }, { threshold: 0.5 });
  for (const { el } of items) {
    el.textContent = '0';
    observer.observe(el);
  }
}
