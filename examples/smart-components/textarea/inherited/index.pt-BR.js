// O campo exibe o texto herdado enquanto não houver um valor próprio. O botão de restauração dispara o evento cancelável sf-field-reset antes de voltar ao valor herdado.
const initialize = async () => {
  await customElements.whenDefined('sf-input-textarea');
  const field = document.querySelector('sf-input-textarea[name="signature"]');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('change', () => docara.example.log('change', {value: field.value}));
  field.addEventListener('sf-field-reset', (event) => docara.example.log('sf-field-reset', event.detail));
};

initialize();
