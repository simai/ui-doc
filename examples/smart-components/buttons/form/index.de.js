// Eine Absende-Schaltfläche überträgt Name und Wert mit dem Formular.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const form = document.querySelector('#buttons-form');
  const exporter = document.querySelector('#buttons-form-export');
  if (!form || !exporter || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  form.addEventListener('click', (event) => {
    const submitter = event.target.closest('button[type="submit"]');
    if (!submitter) return;
    event.preventDefault();
    const data = new FormData(form, submitter);
    docara.example.log('submit', `intent=${data.get('intent')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'Formular zurückgesetzt'));
  exporter.onClick(() => {
    if (exporter.hasAttribute('loading')) return;
    docara.example.log('click', 'Exportieren — loading');
    exporter.setAttribute('loading', '');
    setTimeout(() => {
      exporter.removeAttribute('loading');
      docara.example.log('fertig', 'loading abgewählt');
    }, 1500);
  });
};

initialize();
