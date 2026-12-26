// El selector es un campo de formulario: enviar envía su código bajo su nombre, reiniciar devuelve el valor con el que fue escrito. El ejemplo mantiene el formulario en la página y lista lo que enviaría.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const form = document.querySelector('#language-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // El iframe no tiene el permiso allow-forms y no emite submit. El ejemplo detecta la pulsación del botón y muestra los datos que se enviarían. En una página, escucha submit.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `language=${new FormData(form).get('language')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'valor nuevamente de'));
};

initialize();
