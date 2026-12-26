// «Riprova» emette sf-file-download-retry. La pagina ripete la preparazione.
// Questo esempio simula un secondo errore.
const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  const file = document.querySelector('#download-file-failed');
  if (!file || file.dataset.exampleReady === 'true') return;
  file.dataset.exampleReady = 'true';
  file.addEventListener('sf-file-download-retry', (event) => {
    docara.example.log('sf-file-download-retry', event.detail);
    file.setAttribute('state', 'preparing');
    setTimeout(() => file.setAttribute('state', 'error'), 1500);
  });
};

initialize();
