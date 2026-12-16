// El campo participa en la forma como radios y casillas de verificación nativas: una entrada para una opción, una entrada por valor para varios, nada cuando no se elige nada; se requiere parar el envío hasta que se elige una tarjeta.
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
  form.addEventListener('reset', () => docara.example.log('reset', 'Los valores se devolvieron al atributo value'));
};

initialize();
