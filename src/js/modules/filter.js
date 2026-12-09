// Topic filter: buttons [data-filter="Topic"] (aria-pressed, "" = all) show only the items [data-cat="Topic"] inside the root.
// One topic at a time; the count is announced in [data-filter-status]. Without JS every item stays visible.
export default function init(root) {
  const buttons = [...root.querySelectorAll('[data-filter]')];
  const items = [...root.querySelectorAll('[data-cat]')];
  const status = root.querySelector('[data-filter-status]');

  const select = (topic) => {
    let shown = 0;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
    for (const item of items) {
      item.hidden = Boolean(topic) && item.dataset.cat !== topic;
      if (!item.hidden) shown += 1;
    }
    if (status) status.textContent = `${shown} Artikel angezeigt`;
  };

  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.filter));
  root.classList.add('is-filterable');
}
