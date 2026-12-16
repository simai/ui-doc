// Enquanto o campo não tiver valor próprio, ele exibe o valor herdado. O botão de restauração dispara primeiro o evento cancelável sf-field-reset e depois volta ao valor herdado.
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const field = document.querySelector('sf-input[name="sender"]');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('change', () => docara.example.log('change', {value: field.value}));
  field.addEventListener('sf-field-reset', (event) => docara.example.log('sf-field-reset', event.detail));
};

initialize();
