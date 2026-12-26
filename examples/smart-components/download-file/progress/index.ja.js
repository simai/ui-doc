// 時間のかかるビルドです。アプリケーションが value で進捗を通知し、リングと「準備中…45%」で表示します。cancelable により「キャンセル」で停止できます。cancel イベントの既定動作を取り消さないため、行はすぐに再利用可能になり、アプリケーション側は自分の処理だけを停止します。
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
      const archive = new Blob([Uint8Array.from(atob('UEsDBBQAAAgIAAAAIVwr4PsNLgAAACwAAAAKAAAA6Kqs5piOLnR4dAv29HX0VHArSsxNLc8vylZ43LT1cfPmx83THzevfty06HHznsdNQMaSx83TuABQSwECFAMUAAAICAAAACFcK+D7DS4AAAAsAAAACgAAAAAAAAAAAAAAgAEAAAAA6Kqs5piOLnR4dFBLBQYAAAAAAQABADgAAABWAAAAAAA='), (c) => c.charCodeAt(0))], {type: 'application/zip'});
      file.setAttribute('file-size', `${archive.size} バイト`);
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
