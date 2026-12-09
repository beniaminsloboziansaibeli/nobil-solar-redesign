// Ratgeber C „Zahlen": a list of giant key figures. The item nearest the middle of the screen (or the one hovered /
// focused) becomes active: it lights up, its number counts up once, and the sticky side panel shows its article.
// Without JS (and under reduced motion: no counting) it stays a readable list of links with their teasers.
import { countUp } from '../motion/count.js';

export default function init(root) {
  const items = [...root.querySelectorAll('.numstage__item')];
  const panel = {
    meta: root.querySelector('[data-panel-meta]'),
    title: root.querySelector('[data-panel-title]'),
    text: root.querySelector('[data-panel-text]'),
  };
  const counted = new WeakSet();
  let active = null;
  let pinned = null; // hover / focus wins over the scroll position

  const count = (el) => {
    if (counted.has(el)) return;
    counted.add(el);
    countUp(el, 1100);
  };

  const activate = (item) => {
    if (!item || item === active) return;
    active?.removeAttribute('data-active');
    active = item;
    item.setAttribute('data-active', '');
    const num = item.querySelector('[data-num]');
    if (num) count(num);
    panel.meta.innerHTML = item.querySelector('.numstage__meta').innerHTML;
    panel.title.textContent = item.querySelector('.numstage__title').textContent;
    panel.text.textContent = item.querySelector('.numstage__teaser').textContent;
    root.style.setProperty('--active', items.indexOf(item));
  };

  let ticking = false;
  const fromScroll = () => {
    ticking = false;
    if (pinned) return;
    const middle = innerHeight * 0.45;
    let best = null, distance = Infinity;
    for (const item of items) {
      const r = item.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - middle);
      if (d < distance) { distance = d; best = item; }
    }
    activate(best);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(fromScroll); } }, { passive: true });

  for (const item of items) {
    item.addEventListener('pointerenter', () => { pinned = item; activate(item); });
    item.addEventListener('pointerleave', () => { pinned = null; });
    item.addEventListener('focusin', () => { pinned = item; activate(item); });
    item.addEventListener('focusout', () => { pinned = null; });
  }

  root.classList.add('is-enhanced');
  active = null;
  activate(items[0]);
  fromScroll();
}
