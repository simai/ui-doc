(async () => {
  // 다음 개수보다 많은 파일은 묶어 모서리에 표시합니다: 10 또는 예상 업로드 시간이 다음 시간보다 긴 경우: 30 초.
  const CORNER_FILES = 10;
  const CORNER_SECONDS = 30;
  const SPEED = 2 * 1024 * 1024; // 바이트/초 — 마지막 업로드 기준 추정치
  const toCorner = (files) => files.length > CORNER_FILES || files.reduce((sum, file) => sum + file.size, 0) / SPEED > CORNER_SECONDS;

  const row = (id, name, size, state, progress, error) => ({
    id, name, fileSize: size, state, progress,
    ...(error ? {errorMessage: error, retryText: '다시 시도'} : {}),
  });
  const sample = () => [
    row('a', '할인행사-공지.pdf', '420 KB', 'process', 0),
    row('b', '배너-1920x600.jpg', '1,8 MB', 'process', 0),
    row('c', '11월-가격표.xlsx', '96 KB', 'process', 0),
  ];
  // 모서리 패널은 표시할 때만 로드합니다. 현재 보이는 요소만 기다립니다.
  await Promise.all(['sf-file-upload', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const upload = document.querySelector('#upload');
  const corner = document.querySelector('#corner');
  const batch = document.querySelector('#batch');
  let timer = 0;

  const stop = () => { clearInterval(timer); timer = 0; };
  const drive = (items, failId) => {
    stop();
    upload.items = items;
    timer = setInterval(() => {
      const next = upload.items.map((item) => {
        if (item.state !== 'process') return item;
        const progress = Math.min(100, (item.progress || 0) + 12);
        if (item.id === failId && progress >= 62) return {...item, state: 'error', progress: 62, errorMessage: '연결이 끊긴 시점: 62 %', retryText: '다시 시도'};
        return {...item, progress, state: progress >= 100 ? 'done' : 'process'};
      });
      upload.items = next;
      if (next.every((item) => item.state !== 'process')) {
        stop();
        if (!next.some((item) => item.state === 'error')) SF.notify({status: 'success', title: '파일 업로드 완료', text: `${next.length} 개 파일이 문서에 있습니다’.`});
      }
    }, 350);
  };
  const sendToCorner = (total) => {
    stop();
    upload.items = [];
    corner.hidden = false;
    let done = 0;
    batch.setAttribute('total', String(total));
    batch.setAttribute('value', '0');
    batch.setAttribute('run-state', 'running');
    batch.removeAttribute('retryable');
    timer = setInterval(() => {
      done = Math.min(total, done + 3);
      batch.setAttribute('value', String(done));
      batch.setAttribute('remaining', String(Math.round((total - done) * 0.8)));
      if (done < total) return;
      stop();
      batch.setAttribute('run-state', 'partial');
      batch.setAttribute('result-text', `업로드 완료 ${total - 2} / ${total}. 파일 두 개를 업로드하지 못했습니다.`);
      batch.errors = [{text: 'IMG_2291.HEIC: 허용되지 않는 파일 형식입니다'}, {text: 'IMG_2307.jpg: 연결이 끊겼습니다'}];
      batch.setAttribute('retryable', '');
    }, 400);
  };
  const show = (state) => {
    stop();
    corner.hidden = true;
    if (state === 'empty') upload.items = [];
    if (state === 'run') drive(sample(), null);
    if (state === 'error') drive(sample(), 'b');
    if (state === 'many') sendToCorner(48);
    if (state === 'done') upload.items = sample().map((item) => ({...item, state: 'done', progress: 100}));
  };

  upload.addEventListener('change', (event) => {
    const files = [...(event.target.files || [])];
    if (!files.length) return;
    if (toCorner(files)) { sendToCorner(files.length); return; }
    drive((upload.items || []).concat(files.map((file, index) => row(`u${Date.now()}${index}`, file.name, `${Math.max(1, Math.round(file.size / 1024))} KB`, 'process', 0))), null);
  });
  upload.addEventListener('sf-file-upload-retry', () => {
    drive(upload.items.map((item) => item.state === 'error' ? {...item, state: 'process', progress: 62} : item), null);
  });
  batch.addEventListener('sf-progress-run-cancel', () => { stop(); corner.hidden = true; });
  document.querySelector('#upload-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'run'));
  show('run');
})();
