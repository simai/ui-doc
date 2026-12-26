(async () => {
  await Promise.all(['sf-file-upload', 'sf-progress-run'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#state-unknown').items = [{id: 'x', name: '사진-보관파일.zip', fileSize: '84 MB', state: 'process'}];
  document.querySelector('#state-error').items = [
    {id: 'y', name: '배너-1920x600.jpg', fileSize: '1,8 MB', state: 'error', progress: 62, errorMessage: '연결이 끊긴 시점: 62 %', retryText: '다시 시도'},
    {id: 'z', name: '공지.pdf', fileSize: '420 KB', state: 'done', progress: 100},
  ];
  const many = document.querySelector('#state-many');
  many.setAttribute('total', '48');
  many.setAttribute('value', '18');
  many.setAttribute('remaining', '24');
  const partial = document.querySelector('#state-partial');
  partial.setAttribute('total', '48');
  partial.setAttribute('value', '48');
  partial.setAttribute('run-state', 'partial');
  partial.setAttribute('result-text', '업로드 완료 46 / 48. 파일 두 개를 업로드하지 못했습니다.');
  partial.errors = [{text: 'IMG_2291.HEIC: 허용되지 않는 파일 형식입니다'}, {text: 'IMG_2307.jpg: 연결이 끊겼습니다'}];
})();
