// Das Formular sendet bereinigtes HTML unter dem Feldnamen. change
// wird ausgelöst, wenn der Fokus das gesamte Feld verlässt.
const initialize = async () => {
  await customElements.whenDefined('sf-input-rich');
  const form = document.querySelector('#rich-text-news');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const body = form.querySelector('sf-input-rich[name="body"]');
  body.addEventListener('change', () => docara.example.log('change', {value: body.value}));
  // Das Beispiel-Frame kann kein Formular absenden. Die Schaltfläche prüft die
  // Felder und protokolliert die Daten, die das Formular senden würde.
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    docara.example.log('FormData', Object.fromEntries(new FormData(form)));
  });
};

initialize();
