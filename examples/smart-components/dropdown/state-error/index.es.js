// La página establece el error y lo quita: "Guardar" sin estado lo muestra de nuevo, una opción lo borra. La página comprueba en la propia prensa, como hace el controlador de envío de un formulario.
const initialize = async () => {
  await customElements.whenDefined('sf-dropdown');
  const status = document.querySelector('sf-dropdown[name="status"]');
  // sf-button manos data-* a su propio botón, por lo que el atributo se lee en cualquiera de los dos.
  const save = document.querySelector('[data-save]');
  if (!status || !save || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';
  save.addEventListener('click', () => {
    const empty = !status.value;
    status.setError({message: empty ? 'Selecciona el estado de la solicitud' : ''});
    docara.example.log('save', {value: status.value, invalid: empty});
  });
  status.addEventListener('change', () => {
    if (status.value) status.setError({message: ''});
    docara.example.log('change', {value: status.value});
  });
};

initialize();
