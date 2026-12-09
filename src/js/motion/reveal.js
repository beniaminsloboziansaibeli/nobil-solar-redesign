// Scroll reveals: [data-reveal] (fade + rise), [data-reveal="fade"], [data-reveal="photo"] (fade + 1.05 → 1).
// [data-reveal-stagger] on a parent reveals its direct children one after another.
// Content is visible without JS: the hidden start state only applies once <html> has .has-reveal (set here),
// and never under prefers-reduced-motion. Each element reveals once.
export function initReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  for (const group of document.querySelectorAll('[data-reveal-stagger]')) {
    [...group.children].forEach((child, i) => {
      if (!child.hasAttribute('data-reveal')) child.setAttribute('data-reveal', group.dataset.revealStagger || '');
      child.style.setProperty('--i', i);
    });
  }

  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;
  document.documentElement.classList.add('has-reveal');

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  for (const item of items) observer.observe(item);
}
