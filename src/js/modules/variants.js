// Prototype configurator (task 2.3, reusable) — variant bar: [data-set="key:value"] sets <html data-key="value">, kept in the URL hash.
export default function init(bar) {
  const root = document.documentElement;
  const buttons = [...bar.querySelectorAll('[data-set]')];

  const apply = (key, value) => {
    root.dataset[key] = value;
    for (const b of buttons) if (b.dataset.set.startsWith(`${key}:`)) b.setAttribute('aria-pressed', String(b.dataset.set === `${key}:${value}`));
  };
  const save = () => {
    const keys = [...new Set(buttons.map((b) => b.dataset.set.split(':')[0]))];
    history.replaceState(null, '', `#${keys.map((k) => `${k}=${root.dataset[k]}`).join('&')}`);
  };

  for (const pair of location.hash.slice(1).split('&')) {
    const [key, value] = pair.split('=');
    if (key && value && buttons.some((b) => b.dataset.set === `${key}:${value}`)) apply(key, value);
  }
  bar.addEventListener('click', (event) => {
    const button = event.target.closest('[data-set]');
    if (!button) return;
    const [key, value] = button.dataset.set.split(':');
    apply(key, value);
    save();
  });
}
