// El texto heredado se muestra mientras que el campo no tiene su propio; el botón de reinicio vuelve a él después de la cancelable sf-field-reset.
const initialize = async () => {
  await customElements.whenDefined('sf-input-textarea');
  const field = document.querySelector('sf-input-textarea[name="signature"]');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('change', () => docara.example.log('change', {value: field.value}));
  field.addEventListener('sf-field-reset', (event) => docara.example.log('sf-field-reset', event.detail));
};

initialize();
