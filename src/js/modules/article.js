// Article reading aids (Ratgeber): the progress bar under the header (.read-progress > span, scaleX = how far the article
// has been read) and the table of contents marking the section in view (aria-current). In the sidebar layout the TOC stays
// open and scrolls itself so the current entry is visible. Everything is readable without JS.
import { countUp } from '../motion/count.js';

export default function init(root) {
  const bar = root.querySelector('.read-progress span, .chapter-bar__fill');
  const body = root.querySelector('.article-body') || root;
  const links = [...root.querySelectorAll('.toc__list a')];
  const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  const aside = root.querySelector('.article__aside');
  const chapterN = root.querySelector('[data-chapter-n]'); // C „Bühne": chapter bar
  const chapterTitle = root.querySelector('[data-chapter-title]');
  const sunRail = root.querySelector('.chapter-bar__sun-rail');
  const pad = (n) => String(n).padStart(2, '0');
  let current = -1;

  const mark = (index) => {
    if (index === current) return;
    current = index;
    links.forEach((a, i) => (i === index ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
    if (chapterN) chapterN.textContent = `${pad(index + 1)} / ${pad(links.length)}`;
    if (chapterTitle) chapterTitle.textContent = links[index]?.textContent ?? '';
    const link = links[index];
    if (aside && link && aside.scrollHeight > aside.clientHeight) {
      const top = link.offsetTop - aside.clientHeight / 2;
      aside.scrollTop = Math.max(0, top);
    }
  };

  let ticking = false;
  const update = () => {
    ticking = false;
    // progress: from the article's top reaching the header to its end reaching the lower part of the viewport
    const rect = body.getBoundingClientRect();
    const done = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - innerHeight * 0.6)));
    if (bar) bar.style.transform = `scaleX(${done.toFixed(4)})`;
    if (sunRail) sunRail.style.transform = `translateX(${(done * 100).toFixed(2)}%)`; // C: the sun rides along the bar
    // current section: the last heading that passed the upper third of the viewport
    let index = 0;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < innerHeight * 0.35) index = i; });
    mark(index);
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();

  // C „Bühne": the key figure in the head counts up once
  const keyNum = root.querySelector('[data-key] [data-num]');
  if (keyNum) countUp(keyNum, 1400);

  // chapter bar dropdown: closes after a pick, on Escape and on a click outside
  const barToc = root.querySelector('.toc--bar details');
  if (barToc) {
    barToc.addEventListener('click', (event) => { if (event.target.closest('a')) barToc.open = false; });
    barToc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && barToc.open) { barToc.open = false; barToc.querySelector('summary').focus(); }
    });
    document.addEventListener('click', (event) => { if (barToc.open && !barToc.contains(event.target)) barToc.open = false; });
  }

  // sidebar layout: the TOC stays open while it is a sidebar
  const details = root.querySelector('.article--side [data-toc-details]');
  if (details) {
    const wide = matchMedia('(min-width: 64rem)');
    const sync = () => { if (wide.matches) details.open = true; };
    wide.addEventListener('change', sync);
    sync();
  }
}
