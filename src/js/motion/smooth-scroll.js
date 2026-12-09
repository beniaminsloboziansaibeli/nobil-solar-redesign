// Smooth wheel scrolling on every page (Lenis), gentle — touch keeps the native scroll (Lenis default syncTouch: false).
// Never started under prefers-reduced-motion. Elements with [data-lenis-prevent] (drawer, scroll tracks) scroll natively;
// while a modal <dialog> is open, Lenis is stopped so the page behind cannot move.
import Lenis from 'lenis';

let lenis = null;
export const getLenis = () => lenis;

export function initSmoothScroll() {
  if (lenis || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  lenis = new Lenis({ lerp: 0.2, wheelMultiplier: 1 }); // short glide (~0.3 s tail), never floaty — 3c.3: 0.12 felt delayed
  document.documentElement.classList.add('lenis');

  // own frame loop until GSAP takes over (see motion/gsap.js)
  const raf = (time) => {
    if (!lenis.__gsap) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
  };
  requestAnimationFrame(raf);

  // stop while any modal dialog (mobile drawer) is open
  // (:modal, not [open]: the promo card is a non-modal open <dialog> and must not freeze the page)
  const syncDialogs = () => (document.querySelector('dialog:modal') ? lenis.stop() : lenis.start());
  new MutationObserver(syncDialogs).observe(document.body, { subtree: true, attributeFilter: ['open'] });

  // in-page anchors (skip link, #sections): jump natively so focus moves too, Lenis just follows
  return lenis;
}
