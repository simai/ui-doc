(async () => {
  await Promise.all(['sf-file-upload', 'sf-progress-run'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#state-unknown').items = [{id: 'x', name: 'photo-archive.zip', fileSize: '84 Mo', state: 'process'}];
  document.querySelector('#state-error').items = [
    {id: 'y', name: 'bannière-1920x600.jpg', fileSize: '1,8 Mo', state: 'error', progress: 62, errorMessage: 'Connexion interrompue 62 %', retryText: 'Réessayer'},
    {id: 'z', name: 'avis.pdf', fileSize: '420 Ko', state: 'done', progress: 100},
  ];
  const many = document.querySelector('#state-many');
  many.setAttribute('total', '48');
  many.setAttribute('value', '18');
  many.setAttribute('remaining', '24');
  const partial = document.querySelector('#state-partial');
  partial.setAttribute('total', '48');
  partial.setAttribute('value', '48');
  partial.setAttribute('run-state', 'partial');
  partial.setAttribute('result-text', 'Téléversé 46 Sortie de 48. Deux fichiers n’ont pas pu être téléversés.');
  partial.errors = [{text: 'IMG_2291.HEIC: type de fichier non autorisé'}, {text: 'IMG_2307.jpg: connexion perdue'}];
})();
