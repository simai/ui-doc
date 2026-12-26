// 「再試行」をクリックしたファイルが準備できない場合、sf-file-download-retry を送信し、ページは再度準備を試みる（ここでは再び失敗する）。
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
