// Hero wow „Der Punkt wird zur Sonne": the orange full stop of the headline travels on scroll and becomes the sun
// above the house. Scroll progress 0→1 of the (tall) section is written to --p; the sun element is moved with
// transform only. Without JS or with reduced motion the sun simply sits at its final place (CSS default).
export default function init(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const stage = root.querySelector('.hx-sticky');
  const dot = root.querySelector('.hx-dot');
  const target = root.querySelector('.hx-target');
  const sun = root.querySelector('.hx-sun');
  if (!stage || !dot || !target || !sun) return;

  let from, to;
  const measure = () => {
    const s = stage.getBoundingClientRect();
    const d = dot.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    // the dot glyph sits low in its box; use a circle of ~22 % of the font size at the baseline
    const size = parseFloat(getComputedStyle(dot).fontSize) * 0.22;
    from = { x: d.left - s.left + d.width / 2, y: d.bottom - s.top - size * 1.1, size };
    to = { x: t.left - s.left + t.width / 2, y: t.top - s.top + t.height / 2, size: t.width };
  };

  const ease = (x) => x * x * (3 - 2 * x); // smoothstep
  const lerp = (a, b, x) => a + (b - a) * x;

  let ticking = false;
  const update = () => {
    ticking = false;
    const r = root.getBoundingClientRect();
    const travel = Math.max(1, r.height - innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / travel));
    const e = ease(Math.min(1, p * 1.25)); // arrives a bit before the end, then the house „switches on"
    root.style.setProperty('--p', p.toFixed(3));
    const size = lerp(from.size, to.size, e);
    sun.style.transform = `translate(${lerp(from.x, to.x, e) - to.size / 2}px, ${lerp(from.y, to.y, e) - to.size / 2}px) scale(${size / to.size})`;
  };
  const request = () => {
    if (!ticking) requestAnimationFrame(update);
    ticking = true;
  };

  measure();
  root.classList.add('is-enhanced');
  update();
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', () => { measure(); update(); });
  document.fonts?.ready.then(() => { measure(); update(); });
}
