// Die Anwendung führt die Aktion aus. Dieses Beispiel merkt sich das Schließen
// nur im Arbeitsspeicher; die Website kann es pro Person speichern.
const dismissed = new Set();
const saveDismissed = (key) => dismissed.add(key);

const initialize = async () => {
  await customElements.whenDefined('sf-alert');
  const alert = document.querySelector('#alert-actions');
  const state = document.querySelector('#alert-actions-state');
  if (!alert || alert.dataset.exampleReady === 'true') return;
  alert.dataset.exampleReady = 'true';

  const openAddressForm = () => { state.textContent = 'Die Anwendung würde jetzt das Adressformular öffnen.'; };
  alert.onAction((action) => {
    if (action === 'edit-address') openAddressForm();
  });
  alert.onClose(() => {
    saveDismissed('delivery-warning');
    state.textContent = `Meldung geschlossen. Gespeicherte Kennung: ${[...dismissed].join(', ')}`;
  });
};

initialize();
