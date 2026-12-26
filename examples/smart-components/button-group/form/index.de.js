// Das Beispiel zeigt die Formulardaten beim Aktivieren der Schaltfläche, da das eingebettete Formular keine eigene Navigation auslösen darf. Beim Zurücksetzen gilt wieder die ursprüngliche Auswahl.
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const form = document.querySelector('#button-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    const data = [...new FormData(form)].map(([key, value]) => `${key}=${value}`);
    docara.example.log('submit', data.join(', ') || 'leer');
  });
  form.addEventListener('reset', () => {
    setTimeout(() => {
      docara.example.log('reset', `period=${form.querySelector('[name="period"]').value}`);
    });
  });
};

initialize();
