// La valeur conserve le format du masque : +33 6 12 34 56 78.
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const phone = document.querySelector('sf-input[name="phone"]');
  if (!phone || phone.dataset.exampleReady === 'true') return;
  phone.dataset.exampleReady = 'true';
  phone.addEventListener('change', () => docara.example.log('change', {value: phone.value}));
};

initialize();
