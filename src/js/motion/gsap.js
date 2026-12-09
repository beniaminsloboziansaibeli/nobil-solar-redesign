// GSAP + ScrollTrigger, loaded only by modules that need them (lazy chunk — never on the initial load).
// Drives Lenis from the GSAP ticker so scroll-linked animations stay in sync with smooth scrolling.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis } from './smooth-scroll.js';

gsap.registerPlugin(ScrollTrigger);

const lenis = getLenis();
if (lenis && !lenis.__gsap) {
  lenis.__gsap = true;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// every scroll animation is written inside this media query → nothing runs under reduced motion
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
export { gsap, ScrollTrigger };
