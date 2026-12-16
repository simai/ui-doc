// L’applicazione carica i file e indica lo stato di ciascun allegato: pronto, in caricamento o rifiutato dal server.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-files');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  composer.files = [
    {id: 'att_1', localId: 'f1', name: 'Contratto.pdf', bytes: 48213, progress: null, error: ''},
    {localId: 'f2', name: 'Regolamento.docx', bytes: 1572864, progress: 0.4, error: ''},
    {localId: 'f3', name: 'Documento scansionato.pdf', bytes: 2048, progress: null, error: 'il file non sembra un documento'},
  ];
};

initialize();
