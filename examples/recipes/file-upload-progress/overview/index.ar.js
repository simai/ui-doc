(async () => {
  // تنتقل المجموعة إلى الزاوية عندما يتجاوز عدد الملفات 10 أو يستغرق الرفع أكثر من 30 ثانية.
  const CORNER_FILES = 10;
  const CORNER_SECONDS = 30;
  const SPEED = 2 * 1024 * 1024; // بايت في الثانية، تقديرًا من آخر عملية رفع
  const toCorner = (files) => files.length > CORNER_FILES || files.reduce((sum, file) => sum + file.size, 0) / SPEED > CORNER_SECONDS;

  const row = (id, name, size, state, progress, error) => ({
    id, name, fileSize: size, state, progress,
    ...(error ? {errorMessage: error, retryText: 'إعادة المحاولة'} : {}),
  });
  const sample = () => [
    row('a', 'قرار-التخفيضات.pdf', '420 كيلوبايت', 'process', 0),
    row('b', 'لافتة-1920x600.jpg', '1,8 ميغابايت', 'process', 0),
    row('c', 'أسعار-نوفمبر.xlsx', '96 كيلوبايت', 'process', 0),
  ];
  // تُحمَّل لوحة الزاوية عند إظهارها، لذلك ننتظر المكوّنات المرئية فقط.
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
        if (item.id === failId && progress >= 62) return {...item, state: 'error', progress: 62, errorMessage: 'انقطع الاتصال عند 62 %', retryText: 'إعادة المحاولة'};
        return {...item, progress, state: progress >= 100 ? 'done' : 'process'};
      });
      upload.items = next;
      if (next.every((item) => item.state !== 'process')) {
        stop();
        if (!next.some((item) => item.state === 'error')) SF.notify({status: 'success', title: 'تم رفع الملفات', text: `${next.length} ملفات في «المستندات».`});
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
      batch.setAttribute('result-text', `اكتمل الرفع ${total - 2} من ${total}. تعذّر رفع ملفين.`);
      batch.errors = [{text: 'IMG_2291.HEIC: هذا النوع من الملفات غير مسموح'}, {text: 'IMG_2307.jpg: انقطع الاتصال'}];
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
    drive((upload.items || []).concat(files.map((file, index) => row(`u${Date.now()}${index}`, file.name, `${Math.max(1, Math.round(file.size / 1024))} كيلوبايت`, 'process', 0))), null);
  });
  upload.addEventListener('sf-file-upload-retry', () => {
    drive(upload.items.map((item) => item.state === 'error' ? {...item, state: 'process', progress: 62} : item), null);
  });
  batch.addEventListener('sf-progress-run-cancel', () => { stop(); corner.hidden = true; });
  document.querySelector('#upload-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'run'));
  show('run');
})();
