// Hero film (Home): muted background loop, no pause button (user 2026-10-25).
// Under prefers-reduced-motion the film never plays: it stays on its poster.
export default function init(video) {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  video.removeAttribute('autoplay');
  video.pause();
}
