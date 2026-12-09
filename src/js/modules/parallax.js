// Scroll-linked depth: [data-parallax="0.15"] moves an element against the scroll (fraction of its own height),
// e.g. a photo inside a frame with overflow: hidden. GSAP ScrollTrigger (scrub), off under reduced motion.
import { gsap, MOTION_OK } from '../motion/gsap.js';

export default function init(root) {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => {
    for (const el of root.querySelectorAll('[data-parallax]')) {
      const amount = Number(el.dataset.parallax) || 0.15;
      gsap.fromTo(el, { yPercent: -amount * 100 }, {
        yPercent: amount * 100,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }
  });
}
