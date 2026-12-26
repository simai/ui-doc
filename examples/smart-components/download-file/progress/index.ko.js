// 긴 작업은 value로 진행률을 알려 링과 백분율로 표시합니다. cancelable을 사용해 중단할 수 있습니다. cancel 이벤트를 취소하지 않으면 행은 바로 준비 상태로 돌아가며 앱은 자체 작업만 중단합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  const file = document.querySelector('#download-file-archive');
  if (!file || file.dataset.exampleReady === 'true') return;
  file.dataset.exampleReady = 'true';
  let timer = 0;
  const stop = () => {
    clearInterval(timer);
    timer = 0;
    file.removeAttribute('value');
  };
  file.addEventListener('sf-file-download-request', (event) => {
    docara.example.log('sf-file-download-request', event.detail);
    if (file.getAttribute('href')) return;
    event.preventDefault();
    let done = 0;
    file.setAttribute('value', '0');
    file.setAttribute('state', 'preparing');
    timer = setInterval(() => {
      done += 5;
      file.setAttribute('value', String(done));
      if (done < 100) return;
      stop();
      const archive = new Blob(['SIMAI Framework'], {type: 'application/zip'});
      file.setAttribute('file-size', '18,6 MB');
      file.setAttribute('href', URL.createObjectURL(archive));
      file.setAttribute('state', 'ready');
      docara.example.log('state', 'ready');
    }, 300);
  });
  file.addEventListener('sf-file-download-cancel', (event) => {
    docara.example.log('sf-file-download-cancel', event.detail);
    stop();
  });
};

initialize();
