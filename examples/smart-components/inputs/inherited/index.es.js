// Hasta que el campo tenga un valor propio, muestra el heredado; el botón de reinicio vuelve a él y envía el anulable sf-field-reset Primero.
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const field = document.querySelector('sf-input[name="sender"]');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('change', () => docara.example.log('change', {value: field.value}));
  field.addEventListener('sf-field-reset', (event) => docara.example.log('sf-field-reset', event.detail));
};

initialize();
