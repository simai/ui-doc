// Il messaggio resta al suo posto e l’azione viene eseguita dalla pagina. La chiusura
// è conservata in memoria nella demo. Il sito può salvarla nelle preferenze dell’utente.
const dismissed = new Set();
const saveDismissed = (key) => dismissed.add(key);

const initialize = async () => {
  await customElements.whenDefined('sf-alert');
  const alert = document.querySelector('#alert-actions');
  const state = document.querySelector('#alert-actions-state');
  if (!alert || alert.dataset.exampleReady === 'true') return;
  alert.dataset.exampleReady = 'true';

  const openAddressForm = () => { state.textContent = 'La pagina aprirebbe il modulo dell’indirizzo.'; };
  alert.onAction((action) => {
    if (action === 'edit-address') openAddressForm();
  });
  alert.onClose(() => {
    saveDismissed('delivery-warning');
    state.textContent = `Messaggio chiuso. ID memorizzati: ${[...dismissed].join(', ')}`;
  });
};

initialize();
