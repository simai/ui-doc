// Il campo partecipa al modulo come i pulsanti di scelta e le caselle native: una
// voce per una scelta, una voce per ciascun valore in selezione multipla e nessuna voce
// senza selezione. Con required occorre scegliere una scheda prima di inviare.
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
  form.addEventListener('reset', () => docara.example.log('reset', 'i valori sono tornati a quelli degli attributi value'));
};

initialize();
