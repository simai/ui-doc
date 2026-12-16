// 준비에 실패한 파일 아래의 ‘다시 시도’는 sf-file-download-retry를 보냅니다. 페이지가 파일을 다시 준비하며 이 예제에서는 다시 실패합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  const file = document.querySelector('#download-file-failed');
  if (!file || file.dataset.exampleReady === 'true') return;
  file.dataset.exampleReady = 'true';
  file.addEventListener('sf-file-download-retry', (event) => {
    docara.example.log('sf-file-download-retry', event.detail);
    file.setAttribute('state', 'preparing');
    setTimeout(() => file.setAttribute('state', 'error'), 1500);
  });
};

initialize();
