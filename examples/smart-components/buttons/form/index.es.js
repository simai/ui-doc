// Un botón de envío aporta su nombre y valor al formulario. onClick devuelve el elemento y loading mantiene el ancho del botón durante la operación.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const form = document.querySelector('#buttons-form');
  const exporter = document.querySelector('#buttons-form-export');
  if (!form || !exporter || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // El iframe no tiene el permiso allow-forms y no emite submit. El ejemplo detecta la pulsación del botón y muestra los datos que se enviarían. En una página, escucha submit.
  form.addEventListener('click', (event) => {
    const submitter = event.target.closest('button[type="submit"]');
    if (!submitter) return;
    event.preventDefault();
    const data = new FormData(form, submitter);
    docara.example.log('submit', `intent=${data.get('intent')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'formulario restablecido'));
  exporter.onClick(() => {
    if (exporter.hasAttribute('loading')) return;
    docara.example.log('click', 'Exportar — loading');
    exporter.setAttribute('loading', '');
    setTimeout(() => {
      exporter.removeAttribute('loading');
      docara.example.log('Listo', 'loading sin seleccionar');
    }, 1500);
  });
};

initialize();
