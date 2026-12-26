(async () => {
  await Promise.all(['sf-file-upload', 'sf-progress-run'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#state-unknown').items = [{id: 'x', name: '照片归档.zip', fileSize: '84 MB', state: 'process'}];
  document.querySelector('#state-error').items = [
    {id: 'y', name: '横幅-1920x600.jpg', fileSize: '1.8 MB', state: 'error', progress: 62, errorMessage: '上传到 62% 时连接中断', retryText: '重试'},
    {id: 'z', name: '通知.pdf', fileSize: '420 KB', state: 'done', progress: 100},
  ];
  const many = document.querySelector('#state-many');
  many.setAttribute('total', '48');
  many.setAttribute('value', '18');
  many.setAttribute('remaining', '24');
  const partial = document.querySelector('#state-partial');
  partial.setAttribute('total', '48');
  partial.setAttribute('value', '48');
  partial.setAttribute('run-state', 'partial');
  partial.setAttribute('result-text', '48 个文件中已上传 46 个，两个文件上传失败。');
  partial.errors = [{text: 'IMG_2291.HEIC：不支持此文件类型'}, {text: 'IMG_2307.jpg：连接中断'}];
})();
