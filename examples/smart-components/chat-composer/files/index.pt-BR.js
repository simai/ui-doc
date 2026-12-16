// O host faz o upload dos arquivos e entrega os chips de volta: pronto, upload e
// recusada pelo servidor.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-files');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  composer.files = [
    {id: 'att_1', localId: 'f1', name: 'Contrato.pdf', bytes: 48213, progress: null, error: ''},
    {localId: 'f2', name: 'Regulamento.docx', bytes: 1572864, progress: 0.4, error: ''},
    {localId: 'f3', name: 'Digitalização.pdf', bytes: 2048, progress: null, error: 'não parece ser um documento'},
  ];
};

initialize();
