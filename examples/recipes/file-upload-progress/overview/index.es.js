(async () => {
  // El lote pasa a la esquina si hay más de diez archivos o la carga tarda más de 30 segundos.
  const CORNER_FILES = 10;
  const CORNER_SECONDS = 30;
  const SPEED = 2 * 1024 * 1024; // bytes por segundo, estimados a partir de la última carga
  const toCorner = (files) => files.length > CORNER_FILES || files.reduce((sum, file) => sum + file.size, 0) / SPEED > CORNER_SECONDS;

  const row = (id, name, size, state, progress, error) => ({
    id, name, fileSize: size, state, progress,
    ...(error ? {errorMessage: error, retryText: 'Reintentar'} : {}),
  });
  const sample = () => [
    row('a', 'orden-sobre-rebajas.pdf', '420 kB', 'process', 0),
    row('b', 'banner-1920x600.jpg', '1,8 MB', 'process', 0),
    row('c', 'precios-noviembre.xlsx', '96 kB', 'process', 0),
  ];
  // El panel oculto se carga cuando se muestra. Solo hay que esperar a los elementos visibles.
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
        if (item.id === failId && progress >= 62) return {...item, state: 'error', progress: 62, errorMessage: 'conexión interrumpida al 62 %', retryText: 'Reintentar'};
        return {...item, progress, state: progress >= 100 ? 'done' : 'process'};
      });
      upload.items = next;
      if (next.every((item) => item.state !== 'process')) {
        stop();
        if (!next.some((item) => item.state === 'error')) SF.notify({status: 'success', title: 'Archivos cargados', text: `${next.length} archivos en «Documentos».`});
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
      batch.setAttribute('result-text', `Cargados ${total - 2} de ${total}. Dos archivos no se han podido cargar.`);
      batch.errors = [{text: 'IMG_2291.HEIC: formato no admitido'}, {text: 'IMG_2307.jpg: conexión interrumpida'}];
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
    drive((upload.items || []).concat(files.map((file, index) => row(`u${Date.now()}${index}`, file.name, `${Math.max(1, Math.round(file.size / 1024))} kB`, 'process', 0))), null);
  });
  upload.addEventListener('sf-file-upload-retry', () => {
    drive(upload.items.map((item) => item.state === 'error' ? {...item, state: 'process', progress: 62} : item), null);
  });
  batch.addEventListener('sf-progress-run-cancel', () => { stop(); corner.hidden = true; });
  document.querySelector('#upload-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'run'));
  show('run');
})();
