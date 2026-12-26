// L’hôte importe les fichiers puis indique l’état de chaque pièce jointe : prête, en cours d’importation ou refusée par le serveur.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-files');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  composer.files = [
    {id: 'att_1', localId: 'f1', name: 'Contrat.pdf', bytes: 48213, progress: null, error: ''},
    {localId: 'f2', name: 'Règlement.docx', bytes: 1572864, progress: 0.4, error: ''},
    {localId: 'f3', name: 'Document numérisé.pdf', bytes: 2048, progress: null, error: 'le fichier ne semble pas être un document'},
  ];
};

initialize();
