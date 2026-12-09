// Prototype tool (home-kombi.html): one <select> per section switches which [data-variant] of [data-slot] is shown
// („aus" hides the section). The combination lives in the URL hash (#hero=a&kunden=story…) so it can be shared
// and survives reloads. Not part of the production site.
// Live client demo: a tab opened with ?site hides the bar and follows every change made in the other kombi tabs
// (same origin, BroadcastChannel) — it switches to the page of the configurator in use and scrolls to the changed section.
const channel = 'BroadcastChannel' in window ? new BroadcastChannel('nobil-kombi') : null;
const isSite = new URLSearchParams(location.search).has('site');

export default function init(bar) {
  const selects = [...bar.querySelectorAll('[data-slot-select]')];
  const rootSelects = [...bar.querySelectorAll('[data-root-select]')]; // page-wide options, e.g. footer → <html data-footer>
  const setRoot = (select) => { document.documentElement.dataset[select.dataset.rootSelect] = select.value; };
  const toggle = bar.querySelector('.kb-bar__toggle');

  const apply = (slotId, value) => {
    const slot = document.querySelector(`[data-slot="${slotId}"]`);
    if (!slot) return;
    const wrap = slot.closest('.dir__wrap') || slot;
    wrap.hidden = value === 'aus';
    for (const variant of slot.querySelectorAll(':scope > .kb-variant')) variant.hidden = variant.dataset.variant !== value;
  };

  const writeHash = () => {
    const params = new URLSearchParams([...selects.map((s) => [s.dataset.slotSelect, s.value]), ...rootSelects.map((s) => [s.dataset.rootSelect, s.value])]);
    history.replaceState(null, '', `#${params}`);
    return params;
  };

  const send = (changed) => { if (!isSite) channel?.postMessage({ page: location.pathname, hash: `${writeHash()}`, changed }); };

  const refresh = () => window.dispatchEvent(new Event('resize')); // modules that measure (e.g. sunrise) re-measure

  const params = new URLSearchParams(location.hash.slice(1));
  for (const select of selects) {
    const wanted = params.get(select.dataset.slotSelect);
    if (wanted && [...select.options].some((o) => o.value === wanted)) select.value = wanted;
    apply(select.dataset.slotSelect, select.value);
    select.addEventListener('change', () => {
      apply(select.dataset.slotSelect, select.value);
      send(select.dataset.slotSelect);
      refresh();
    });
  }

  for (const select of rootSelects) {
    const wanted = params.get(select.dataset.rootSelect);
    if (wanted && [...select.options].some((o) => o.value === wanted)) select.value = wanted;
    setRoot(select);
    select.addEventListener('change', () => { setRoot(select); send(); });
  }

  bar.querySelector('[data-kb-reset]').addEventListener('click', () => {
    for (const select of selects) {
      select.selectedIndex = 0;
      apply(select.dataset.slotSelect, select.value);
    }
    for (const select of rootSelects) { select.selectedIndex = 0; setRoot(select); }
    send();
    refresh();
  });

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    bar.classList.toggle('is-collapsed', !open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  if (matchMedia('(max-width: 40rem)').matches) setOpen(false);
  refresh();

  if (!channel) return;
  if (!isSite) {
    // bringing a configurator tab to the front shows its page in the site tab
    const announce = () => { if (document.visibilityState === 'visible') send(); };
    document.addEventListener('visibilitychange', announce);
    announce();
    return;
  }

  document.documentElement.classList.add('kb-site');
  channel.addEventListener('message', ({ data }) => {
    if (data.page !== location.pathname) { location.replace(`${data.page}?site#${data.hash}`); return; }
    const next = new URLSearchParams(data.hash);
    for (const select of selects) {
      const value = next.get(select.dataset.slotSelect);
      if (value && value !== select.value) { select.value = value; apply(select.dataset.slotSelect, value); }
    }
    for (const select of rootSelects) {
      const value = next.get(select.dataset.rootSelect);
      if (value && value !== select.value) { select.value = value; setRoot(select); }
    }
    history.replaceState(null, '', `${location.search}#${next}`);
    refresh();
    if (data.changed) document.querySelector(`[data-slot="${data.changed}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
