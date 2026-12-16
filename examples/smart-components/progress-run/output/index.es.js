// screak() se añade a la salida; el panel sigue la línea más reciente sólo mientras el lector está al final. La descarga es una petición que una página puede cancelar para servir a su propio archivo; la palanca indica cuando el panel se abre o se cierra.
const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-output');
  run.addEventListener('sf-progress-run-toggle', (event) => docara.example.log('sf-progress-run-toggle', event.detail));
  run.addEventListener('sf-progress-run-download', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-download', event.detail);
  });
  let count = 0;
  const timer = setInterval(() => {
    count += 1;
    run.chunk({text: `Archivos comprimidos: ${count * 40}\n`});
    if (count === 30) clearInterval(timer);
  }, 600);
};

initialize();
