// Line tabs (ARIA tabs pattern, automatic activation): [role="tab"][aria-controls] inside [role="tablist"],
// panels [role="tabpanel"]. Arrow keys / Home / End move between tabs; optional [data-step="1|-1"] buttons.
// Without JS (no .is-enhanced) the tab list is hidden by CSS and every panel stays visible.
export default function init(root) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  if (!tabs.length) return;
  const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls'));

  const select = (index, { focus = false } = {}) => {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = panelOf(tab);
      if (panel) panel.hidden = !active;
    });
    if (focus) tabs[index].focus();
  };
  const current = () => tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');

  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
  root.querySelector('[role="tablist"]').addEventListener('keydown', (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next;
    if (event.key in keys) next = (current() + keys[event.key] + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    select(next, { focus: true });
  });
  for (const step of root.querySelectorAll('[data-step]')) {
    step.addEventListener('click', () => select((current() + Number(step.dataset.step) + tabs.length) % tabs.length));
  }

  root.classList.add('is-enhanced');
  select(Math.max(0, current()));
}
