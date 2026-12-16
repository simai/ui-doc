// «Reintentar» emite sf-file-download-retry. La página vuelve a preparar el archivo; en este ejemplo vuelve a fallar.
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
