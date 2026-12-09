// Fold on phones: the <details> inside the root are all open in the HTML (no JS = everything readable).
// Phones (< 48rem): an accordion, only the first one open. Wider: all open, the summaries no longer toggle (CSS hides the
// „+" icon). Re-applied when the width crosses the breakpoint.
export default function init(root) {
  const items = [...root.querySelectorAll('details')];
  const phone = matchMedia('(max-width: 47.99rem)');

  const apply = () => {
    items.forEach((item, i) => {
      item.open = !phone.matches || i === 0;
      item.querySelector('summary').tabIndex = phone.matches ? 0 : -1;
    });
    root.classList.toggle('is-folding', phone.matches);
  };

  root.addEventListener('click', (event) => {
    if (!phone.matches && event.target.closest('summary')) event.preventDefault();
  });
  phone.addEventListener('change', apply);
  apply();
}
