// O valor mantém o formato da máscara: +55 (11) 91234-5678.
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const phone = document.querySelector('sf-input[name="phone"]');
  if (!phone || phone.dataset.exampleReady === 'true') return;
  phone.dataset.exampleReady = 'true';
  phone.addEventListener('change', () => docara.example.log('change', {value: phone.value}));
};

initialize();
