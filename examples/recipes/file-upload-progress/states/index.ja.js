(async () => {
  await Promise.all(['sf-file-upload', 'sf-progress-run'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#state-unknown').items = [{id: 'x', name: 'アーカイブ写真.zip', fileSize: '84 MB', state: 'process'}];
  document.querySelector('#state-error').items = [
    {id: 'y', name: 'バナー-1920x600.jpg', fileSize: '1,8 MB', state: 'error', progress: 62, errorMessage: 'つながりが中断 62 %', retryText: '再試行'},
    {id: 'z', name: '命令.pdf', fileSize: '420 KB', state: 'done', progress: 100},
  ];
  const many = document.querySelector('#state-many');
  many.setAttribute('total', '48');
  many.setAttribute('value', '18');
  many.setAttribute('remaining', '24');
  const partial = document.querySelector('#state-partial');
  partial.setAttribute('total', '48');
  partial.setAttribute('value', '48');
  partial.setAttribute('run-state', 'partial');
  partial.setAttribute('result-text', '充電 46 から 48. 2 ファイルがダウンロードされていない.');
  partial.errors = [{text: 'IMG_2291.HEIC: こういうファイルはできない。'}, {text: 'IMG_2307.jpg: つながりが中断'}];
})();
