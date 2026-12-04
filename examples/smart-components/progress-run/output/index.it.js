// chunk() aggiunge una riga. Il pannello segue l’output solo se chi legge è già in fondo.
// La pagina può intercettare il download per fornire un file proprio.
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
    run.chunk({text: `File compressi: ${count * 40}\n`});
    if (count === 30) clearInterval(timer);
  }, 600);
};

initialize();
