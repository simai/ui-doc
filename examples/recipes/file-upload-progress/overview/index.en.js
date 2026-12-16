(async () => {
  // Move the batch to the corner when the file count exceeds 10 or the upload will take more than 30 seconds.
  const CORNER_FILES = 10;
  const CORNER_SECONDS = 30;
  const SPEED = 2 * 1024 * 1024; // bytes per second, estimated from the previous upload
  const toCorner = (files) => files.length > CORNER_FILES || files.reduce((sum, file) => sum + file.size, 0) / SPEED > CORNER_SECONDS;

  const row = (id, name, size, state, progress, error) => ({
    id, name, fileSize: size, state, progress,
    ...(error ? {errorMessage: error, retryText: 'Try again'} : {}),
  });
  const sample = () => [
    row('a', 'sale-announcement.pdf', '420 KB', 'process', 0),
    row('b', 'banner-1920x600.jpg', '1.8 MB', 'process', 0),
    row('c', 'november-prices.xlsx', '96 KB', 'process', 0),
  ];
  // The corner panel loads when shown. Wait only for visible parts.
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
        if (item.id === failId && progress >= 62) return {...item, state: 'error', progress: 62, errorMessage: 'connection lost at 62%', retryText: 'Try again'};
        return {...item, progress, state: progress >= 100 ? 'done' : 'process'};
      });
      upload.items = next;
      if (next.every((item) => item.state !== 'process')) {
        stop();
        if (!next.some((item) => item.state === 'error')) SF.notify({status: 'success', title: 'Files uploaded', text: `${next.length} files in “Documents”.`});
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
      batch.setAttribute('result-text', `Uploaded ${total - 2} of ${total}. Two files failed to upload.`);
      batch.errors = [{text: 'IMG_2291.HEIC: file type not allowed'}, {text: 'IMG_2307.jpg: connection lost'}];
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
