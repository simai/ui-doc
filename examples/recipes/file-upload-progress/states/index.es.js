(async () => {
  await Promise.all(['sf-file-upload', 'sf-progress-run'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#state-unknown').items = [{id: 'x', name: 'archivo-fotografía.zip', fileSize: '84 MB', state: 'process'}];
  document.querySelector('#state-error').items = [
    {id: 'y', name: 'banner-1920x600.jpg', fileSize: '1,8 MB', state: 'error', progress: 62, errorMessage: 'conexión interrumpida al 62 %', retryText: 'Reintentar'},
    {id: 'z', name: 'orden.pdf', fileSize: '420 kB', state: 'done', progress: 100},
  ];
  const many = document.querySelector('#state-many');
  many.setAttribute('total', '48');
  many.setAttribute('value', '18');
  many.setAttribute('remaining', '24');
  const partial = document.querySelector('#state-partial');
  partial.setAttribute('total', '48');
  partial.setAttribute('value', '48');
  partial.setAttribute('run-state', 'partial');
  partial.setAttribute('result-text', 'Cargados 46 de 48. Dos archivos no se han podido cargar.');
  partial.errors = [{text: 'IMG_2291.HEIC: formato no admitido'}, {text: 'IMG_2307.jpg: conexión interrumpida'}];
})();
