// 3D house on the energy-flow stage (service pages). The SVG house stays in the HTML as poster / no-JS / no-WebGL
// fallback; Three.js (own lazy chunk) loads only when the stage comes near the viewport. The scene follows the
// section state set by module energyflow ([data-sun], [data-flows], [data-grid-off]) and the wall choice <html data-walls>.
// Reduced motion: no camera dolly, no moving dashes, states switch instantly.
// Prototype: <html data-house="svg"> (kombi bar) or ?3d=0 shows the light SVG house only.
// Home „Leistungen" (variant „Haus · 3D"): same scene inside .explorer__scene; its „+" hotspots are the labels.
// data-min-width: below it the light SVG house stays (phones skip the Three.js download).
export default function init(root) {
  const canvas = root.querySelector('canvas');
  const section = root.closest('.ef, .explorer');
  const stage = root.closest('.ef__stage, .explorer__scene');
  if (!canvas || !section || !('WebGL2RenderingContext' in window)) return;
  if (root.dataset.minWidth && !matchMedia(`(min-width: ${root.dataset.minWidth})`).matches) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const html = document.documentElement;
  const walls = () => html.dataset.walls || root.dataset.walls || 'fachwerk';
  const svgOnly = () => html.dataset.house === 'svg' || new URLSearchParams(location.search).get('3d') === '0';
  let house = null, loading = false, inView = false;

  // 3D labels ([data-label] chips): positioned by the scene; which are active + their numbers comes from energyflow
  const labelEls = section.matches('.explorer') ? stage.querySelectorAll('.explorer__spot[data-label]') : root.querySelectorAll('.ef3d-label');
  const labels = Object.fromEntries([...labelEls].map((el) => [el.dataset.label, el]));
  const sync = () => house?.setState({ sun: section.dataset.sun, flows: (section.dataset.flows || '').split(' ').filter(Boolean), gridOff: section.hasAttribute('data-grid-off') });
  const onScroll = () => {
    if (!house) return;
    const r = section.getBoundingClientRect(), vh = window.innerHeight;
    house.setScroll(Math.min(1, Math.max(0, (vh - r.top) / (r.height + vh))));
  };

  const load = async () => {
    loading = true;
    try {
      const { createHouse } = await import('../three/house-scene.js');
      house = createHouse(canvas, { walls: walls(), reducedMotion, labels });
    } catch (error) {
      console.warn('3D house unavailable, keeping the illustration', error);
      return;
    }
    sync();
    onScroll();
    house.setVisible(inView);
    // show the canvas only after its first frames are drawn (no blank flash over the SVG poster)
    requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.toggle('is-3d', !svgOnly())));
    new MutationObserver(sync).observe(section, { attributes: true, attributeFilter: ['data-sun', 'data-flows', 'data-grid-off'] });
    new MutationObserver(() => house.setWalls(walls())).observe(html, { attributes: true, attributeFilter: ['data-walls'] });
    window.addEventListener('scroll', onScroll, { passive: true });
  };

  const update = () => {
    if (inView && !svgOnly() && !house && !loading) load();
    house?.setVisible(inView && !svgOnly());
    if (house) stage.classList.toggle('is-3d', !svgOnly());
  };
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { rootMargin: '300px 0px' }).observe(stage);
  new MutationObserver(update).observe(html, { attributes: true, attributeFilter: ['data-house'] });
}
