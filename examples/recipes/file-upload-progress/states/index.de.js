(async () => {
  await Promise.all(['sf-file-upload', 'sf-progress-run'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#state-unknown').items = [{id: 'x', name: 'fotoarchiv.zip', fileSize: '84 MB', state: 'process'}];
  document.querySelector('#state-error').items = [
    {id: 'y', name: 'banner-1920x600.jpg', fileSize: '1,8 MB', state: 'error', progress: 62, errorMessage: 'Verbindung bei 62 % unterbrochen', retryText: 'Erneut versuchen'},
    {id: 'z', name: 'freigabe.pdf', fileSize: '420 KB', state: 'done', progress: 100},
  ];
  const many = document.querySelector('#state-many');
  many.setAttribute('total', '48');
  many.setAttribute('value', '18');
  many.setAttribute('remaining', '24');
  const partial = document.querySelector('#state-partial');
  partial.setAttribute('total', '48');
  partial.setAttribute('value', '48');
  partial.setAttribute('run-state', 'partial');
  partial.setAttribute('result-text', '46 von 48 Dateien hochgeladen. Zwei Dateien konnten nicht hochgeladen werden.');
  partial.errors = [{text: 'IMG_2291.HEIC: Dieses Dateiformat wird nicht unterstützt'}, {text: 'IMG_2307.jpg: Verbindung unterbrochen'}];
})();
