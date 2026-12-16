// El host sube los archivos y devuelve sus estados: listo, en curso o rechazado por el servidor.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-files');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  composer.files = [
    {id: 'att_1', localId: 'f1', name: 'Contrato.pdf', bytes: 48213, progress: null, error: ''},
    {localId: 'f2', name: 'Reglamento.docx', bytes: 1572864, progress: 0.4, error: ''},
    {localId: 'f3', name: 'Documento escaneado.pdf', bytes: 2048, progress: null, error: 'el archivo no parece un documento'},
  ];
};

initialize();
