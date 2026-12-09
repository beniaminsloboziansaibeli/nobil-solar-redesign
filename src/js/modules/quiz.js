// Quiz: steps [data-quiz-step] shown one at a time, with progress and per-step validation.
// Inline (Home, service pages): steps 1–3; the last one hands the answers to /quiz/ (sessionStorage — no personal data in
// the URL). Page (/quiz/, [data-quiz-page]): all 5 steps; answers from the inline quiz are restored and it opens at step 4.
// Step 4 shows only the blocks [data-quiz-for] of the services chosen in step 1. Every change fires `quiz:update` on the
// form (detail: { data, step }) — the house preview listens to it (and asks with `quiz:request` once it is loaded). Links [data-quiz-pick="pv"] pre-select a service.
// Without JS the form shows all steps and posts to its action. WordPress ([data-cf7]): the page sends to Contact Form 7 (module form).
import { gate, submit as send } from './form.js';

const TOTAL = 5;
const STORE = 'nobil-quiz';

const checks = {
  1: (form) => form.querySelector('[name="interest"]:checked'),
  2: (form) => form.elements.plz.value.trim(),
  3: (form) => form.elements.kwh.value.trim() || form.elements.kwh_unsure.checked,
  4: () => true,
  5: (form) => form.elements.name.value.trim() && form.elements.tel.value.trim() && form.elements.consent.checked,
};

const read = (form) => {
  const data = {};
  for (const [key, value] of new FormData(form)) {
    if (value instanceof File) continue;
    data[key] = key in data ? [].concat(data[key], value) : value;
  }
  return data;
};

export default function init(form) {
  const steps = [...form.querySelectorAll('[data-quiz-step]')];
  const num = form.querySelector('[data-quiz-num]');
  const isPage = form.hasAttribute('data-quiz-page');
  let current = 0;

  const interests = () => [...form.querySelectorAll('[name="interest"]:checked')].map((box) => box.value);

  // step 4: only the blocks of the chosen services
  const syncDetails = () => {
    const chosen = interests().filter((v) => v !== 'unsure');
    for (const block of form.querySelectorAll('[data-quiz-for]')) {
      const id = block.dataset.quizFor;
      block.hidden = id === 'pv-only' ? !(chosen.length === 1 && chosen[0] === 'pv')
        : id === 'unsure' ? chosen.length > 0
        : !chosen.includes(id);
    }
  };

  const update = () => form.dispatchEvent(new CustomEvent('quiz:update', { bubbles: true, detail: { data: read(form), step: current + 1 } }));

  const show = (index, focus = true) => {
    current = index;
    steps.forEach((step, i) => { step.hidden = i !== index; });
    num.textContent = String(index + 1);
    form.style.setProperty('--qz-progress', String((index + 1) / TOTAL));
    if (index === 3) syncDetails();
    if (focus) steps[index].querySelector('legend').focus({ preventScroll: true });
    update();
  };

  const error = (step, on) => {
    const out = step.querySelector('[data-quiz-error]');
    if (out) out.textContent = on ? out.dataset.quizError : '';
  };

  const valid = () => {
    const ok = Boolean(checks[Number(steps[current].dataset.quizStep)](form));
    error(steps[current], !ok);
    return ok;
  };

  const save = () => {
    try { sessionStorage.setItem(STORE, JSON.stringify(read(form))); } catch { /* storage blocked — the quiz page starts empty */ }
  };

  // /quiz/: restore the answers from the inline quiz
  const restore = () => {
    let data;
    try { data = JSON.parse(sessionStorage.getItem(STORE) || 'null'); } catch { data = null; }
    if (!data) return false;
    for (const [key, value] of Object.entries(data)) {
      for (const v of [].concat(value)) {
        const field = form.querySelector(`[name="${key}"][value="${CSS.escape(v)}"]`) || form.elements[key];
        if (!field || field instanceof RadioNodeList) continue;
        if (field.type === 'checkbox' || field.type === 'radio') field.checked = true;
        else field.value = v;
      }
    }
    if (form.elements.kwh_unsure?.checked) form.elements.kwh.disabled = true;
    return Boolean(data.interest);
  };

  form.addEventListener('click', (event) => {
    if (event.target.closest('[data-quiz-back]')) show(current - 1);
    else if (event.target.closest('[data-quiz-next]') && event.target.closest('[data-quiz-next]').type === 'button' && current < steps.length - 1 && valid()) show(current + 1);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!valid()) return;
    if (current < steps.length - 1) { show(current + 1); return; } // Enter in a field = Weiter
    if (isPage && form.dataset.cf7) {
      if (form.getAttribute('aria-busy') === 'true') return;
      const out = steps[current].querySelector('[data-quiz-error]');
      send(form, finalButton, out).then((result) => {
        if (result.status === 'mail_sent') {
          try { sessionStorage.removeItem(STORE); } catch { /* nothing stored */ }
          return;
        }
        // a field of an earlier step was rejected → go there
        const field = result.invalid_fields?.[0] && form.elements[result.invalid_fields[0].field];
        const step = field && !(field instanceof RadioNodeList) && field.closest('[data-quiz-step]');
        if (step && step !== steps[current]) {
          show(steps.indexOf(step));
          error(step, true);
        }
      });
      return;
    }
    if (isPage) {
      try { sessionStorage.removeItem(STORE); } catch { /* nothing stored */ }
      window.location.href = form.action; // prototype: only the thank-you page
      return;
    }
    save();
    window.location.href = form.action;
  });

  form.addEventListener('change', (event) => {
    if (event.target.name === 'kwh_unsure') form.elements.kwh.disabled = event.target.checked;
    error(steps[current], false);
    update();
  });
  form.addEventListener('quiz:request', update);
  form.addEventListener('input', (event) => { if (event.target.name === 'plz' || event.target.name === 'kwh') update(); });

  document.addEventListener('click', (event) => {
    const pick = event.target.closest('[data-quiz-pick]');
    if (!pick) return;
    const box = form.querySelector(`[name="interest"][value="${pick.dataset.quizPick}"]`);
    if (box) box.checked = true;
    error(steps[0], false);
    show(0, false);
  });

  // product tiles: the white fill grows from where the visitor clicked (keyboard: from the centre)
  form.addEventListener('pointerdown', (event) => {
    const tile = event.target.closest('.tile--product');
    if (!tile) return;
    const r = tile.getBoundingClientRect();
    tile.style.setProperty('--cx', `${event.clientX - r.left}px`);
    tile.style.setProperty('--cy', `${event.clientY - r.top}px`);
  });
  form.addEventListener('keydown', (event) => {
    const tile = event.target.closest('.tile--product');
    if (tile) tile.style.removeProperty('--cx'), tile.style.removeProperty('--cy');
  });

  const finalButton = steps[steps.length - 1].querySelector('[type="submit"]');
  if (isPage && form.dataset.cf7) gate(form, finalButton);

  form.classList.add('is-enhanced');
  show(isPage && restore() ? 3 : 0, false);
}
