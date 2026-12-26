// Das Feld funktioniert wie native Radio- und Kontrollkästchen:
// ein Formulareintrag je Auswahlwert, keiner ohne Auswahl. required
// blockiert das Absenden, bis eine Karte gewählt wurde.
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const form = document.querySelector('#choice-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    docara.example.log('submit', {delivery: data.getAll('delivery'), targets: data.getAll('targets')});
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'Die Bedeutung kehrt zurück zu den Attributen. value'));
};

initialize();
