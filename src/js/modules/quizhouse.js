// Quiz page A „Haus" — „Ihr System entsteht": listens to `quiz:update` from the quiz form and builds the house preview.
// data-has on the figure lists the chosen parts (CSS shows them and their energy flows); the summary lists the answers.
// Without JS the house stays a plain illustration of the full system and the summary text explains it.
const LABELS = { pv: 'Photovoltaik', battery: 'Stromspeicher', wallbox: 'Wallbox', heatpump: 'Wärmepumpe', ac: 'Klimaanlage', management: 'Energiemanagement' };

export default function init(figure) {
  const form = figure.closest('.quiz-page')?.querySelector('[data-quiz-page]');
  if (!form) return;
  const list = figure.querySelector('[data-sum-list]');
  const empty = figure.querySelector('[data-sum-empty]');

  const item = (label, value) => {
    const li = document.createElement('li');
    const b = document.createElement('span');
    b.textContent = label;
    li.append(b, document.createTextNode(value));
    return li;
  };

  form.addEventListener('quiz:update', ({ detail: { data } }) => {
    const chosen = [].concat(data.interest || []).filter((v) => v in LABELS);
    figure.dataset.has = chosen.join(' ');
    figure.classList.add('is-live');

    const rows = [];
    if (chosen.length) rows.push(item('Interesse', chosen.map((v) => LABELS[v]).join(', ')));
    if (data.plz) rows.push(item('Ort', data.plz));
    if (data.objekt) rows.push(item('Objekt', data.objekt));
    const dach = [data.dach, data.ausrichtung, data.schatten && `Verschattung: ${data.schatten}`].filter(Boolean).join(' · ');
    if (dach) rows.push(item('Dach', dach));
    if (data.kwh) rows.push(item('Verbrauch', `${Number(data.kwh).toLocaleString('de-DE')} kWh / Jahr`));
    else if (data.kwh_unsure) rows.push(item('Verbrauch', 'Ich bin mir nicht sicher'));
    list.replaceChildren(...rows);
    empty.hidden = rows.length > 0;
  });
  form.dispatchEvent(new Event('quiz:request')); // the quiz may have started before this module loaded
}
