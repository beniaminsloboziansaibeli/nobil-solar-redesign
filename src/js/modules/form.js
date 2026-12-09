// Enquiry forms sent via Contact Form 7 (WordPress, theme inc/forms.php): [data-cf7] = CF7's REST endpoint. The prototype has
// no data-cf7, so its forms keep posting to their action. Success → the form's action (/vielen-dank/).
// [data-recaptcha] = reCAPTCHA v3 site key: Google's script loads only with consent „spam" (module consent); until then the
// submit stays hidden and [data-form-alt] offers „Zustimmen und senden" + phone / e-mail / WhatsApp.
// Also used by module quiz (gate + submit for the Systemberechnung page).
import { readConsent, saveConsent } from './consent.js';
import { conversion } from './analytics.js';

const FAIL = 'Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns an.';
// campaign parameters of this URL → hidden fields of the lead mail (gclid/gbraid/wbraid = Google Ads click IDs, user 2026-12-04)
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid'];

let recaptcha;
const loadRecaptcha = (key) => {
  recaptcha ||= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(key)}`;
    script.async = true;
    script.onload = () => window.grecaptcha.ready(resolve);
    script.onerror = () => { recaptcha = null; reject(new Error('reCAPTCHA')); };
    document.head.append(script);
  });
  return recaptcha;
};

// FormData for CF7: checkbox groups as name[] (CF7 expects arrays), plus the UTM parameters of this URL (nothing is stored)
const payload = (form) => {
  const groups = new Set();
  for (const box of form.querySelectorAll('input[type="checkbox"][name]')) {
    if (form.querySelectorAll(`input[type="checkbox"][name="${box.name}"]`).length > 1) groups.add(box.name);
  }
  const data = new FormData();
  for (const [key, value] of new FormData(form)) {
    if (value instanceof File && !value.name) continue; // no photo chosen
    data.append(groups.has(key) ? `${key}[]` : key, value);
  }
  const params = new URLSearchParams(window.location.search);
  for (const key of UTM) if (params.get(key)) data.set(key, params.get(key).slice(0, 200));
  return data;
};

// reCAPTCHA gate: submit only with consent, otherwise the alternatives
export function gate(form, submit) {
  const key = form.dataset.recaptcha;
  const alt = form.querySelector('[data-form-alt]');
  if (!key || !alt) return;
  const allow = alt.querySelector('[data-form-allow]');
  const sync = () => {
    const ok = Boolean(readConsent()?.spam);
    submit.hidden = !ok;
    alt.hidden = ok;
    allow.hidden = false;
  };
  allow.addEventListener('click', () => {
    saveConsent({ spam: true });
    form.requestSubmit(submit);
  });
  // with consent: fetch the script as soon as the visitor starts filling in the form
  form.addEventListener('focusin', () => { if (readConsent()?.spam) loadRecaptcha(key).catch(() => {}); });
  document.addEventListener('nobil:consent', sync);
  sync();
}

// Sends the form to CF7. Resolves with CF7's response ({ status, message, invalid_fields }); marks invalid fields.
export async function submit(form, button, out) {
  button.disabled = true;
  form.setAttribute('aria-busy', 'true');
  out.textContent = '';
  for (const field of form.querySelectorAll('[aria-invalid]')) field.removeAttribute('aria-invalid');
  for (const hint of form.querySelectorAll('[data-field-error]')) {
    form.querySelector(`[aria-describedby="${hint.id}"]`)?.removeAttribute('aria-describedby');
    hint.remove();
  }
  let result;
  try {
    const data = payload(form);
    const key = form.dataset.recaptcha;
    if (key) data.set('_wpcf7_recaptcha_response', await loadRecaptcha(key).then(() => window.grecaptcha.execute(key, { action: 'contactform' })));
    const response = await fetch(form.dataset.cf7, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    result = await response.json();
  } catch {
    result = { status: 'error', message: FAIL };
  }
  if (result.status === 'mail_sent') {
    // [data-lead] = quiz | kontakt (inc/forms.php): Google Ads conversion first (only with „Marketing", at most ~1 s), then the
    // thank-you page (GA4 counts thanks_page there)
    if (form.dataset.lead) await conversion(form.dataset.lead, { email: form.elements.email?.value, tel: form.elements.tel?.value });
    window.location.href = form.action;
    return result;
  }
  // marked fields + CF7's reason under each one (read with the field via aria-describedby)
  for (const { field, message } of result.invalid_fields || []) {
    const control = form.elements[field];
    if (!control || control instanceof RadioNodeList) continue;
    control.setAttribute('aria-invalid', 'true');
    if (!message) continue;
    const hint = Object.assign(document.createElement('p'), { id: `${control.id || field}-error`, className: 'field__error', textContent: message });
    hint.dataset.fieldError = '';
    control.after(hint);
    control.setAttribute('aria-describedby', hint.id);
  }
  out.textContent = result.message || FAIL;
  button.disabled = false;
  form.removeAttribute('aria-busy');
  return result;
}

export default function init(form) {
  if (!form.dataset.cf7) return;
  const button = form.querySelector('[type="submit"]');
  const out = document.createElement('p');
  out.className = 'field__error';
  out.setAttribute('role', 'alert');
  button.before(out);
  gate(form, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (form.getAttribute('aria-busy') !== 'true') submit(form, button, out);
  });
}
