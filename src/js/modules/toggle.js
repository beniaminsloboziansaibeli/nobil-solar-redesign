// Two-state buttons: [data-toggle] flips aria-expanded (if present) or aria-pressed on click.
// Used by chips (multi-select filters) and the orange „+" when it opens nothing else yet.
export default function init(root) {
  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-toggle]');
    if (!button || !root.contains(button)) return;
    const attr = button.hasAttribute('aria-expanded') ? 'aria-expanded' : 'aria-pressed';
    button.setAttribute(attr, String(button.getAttribute(attr) !== 'true'));
  });
}
