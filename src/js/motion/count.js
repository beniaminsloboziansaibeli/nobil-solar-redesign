// Count a number up from 0 to the value written in the HTML (de-DE: „20.400", „4,1"), keeping its decimals.
// The element keeps its final width (no layout shift); nothing happens under reduced motion or for 0 / non-numbers.
export function countUp(el, duration = 1200) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const source = el.textContent;
  const decimals = (source.split(',')[1] || '').length;
  const target = Number(source.replace(/\./g, '').replace(',', '.'));
  if (!Number.isFinite(target) || target === 0) return;
  const format = new Intl.NumberFormat('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  el.style.display = 'inline-block';
  el.style.minWidth = `${el.getBoundingClientRect().width}px`; // the real final width (separators are narrower than 1ch)
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = t < 1 ? format.format(target * (1 - (1 - t) ** 3)) : source;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
