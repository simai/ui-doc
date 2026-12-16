// El formulario recibe name=value de la opción elegida. Los grupos deshabilitados se omiten y reset restaura el valor inicial.
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const form = document.querySelector('#button-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // El iframe no tiene el permiso allow-forms y no emite submit. El ejemplo detecta la pulsación del botón y muestra los datos que se enviarían. En una página, escucha submit.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    const data = [...new FormData(form)].map(([key, value]) => `${key}=${value}`);
    docara.example.log('submit', data.join(', ') || 'vacío');
  });
  form.addEventListener('reset', () => {
    // El grupo restaura su valor en su propio manejador de reset. Lee el valor después.
    setTimeout(() => {
      docara.example.log('reset', `period=${form.querySelector('[name="period"]').value}`);
    });
  });
};

initialize();
