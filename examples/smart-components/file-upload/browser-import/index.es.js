// Sólo para este ejemplo: el marco de documentación no tiene IndexedDB (su origen es opaco), por lo que put() mantiene los archivos en memoria. En un sitio put() escribe en IndexedDB; la parte componente es la misma.
const kept = new Map();
const full = () => document.querySelector('sf-switch[name="full"] input')?.checked;
const put = (id, file) => new Promise((resolve, reject) => setTimeout(() => {
  if (full()) reject(new Error('No queda espacio de almacenamiento'));
  else { kept.set(id, file); resolve(); }
}, 500));

const initialize = async () => {
  await customElements.whenDefined('sf-file-upload');
  SF.language.register('sf-file-preview', 'es', {
    "aria-label": "Archivo",
    "remove-label": "Quitar {name}",
    "uploading-label": "Subiendo {name}",
    "error-text": "No se subió",
    "error-line": "No se subió: {message}",
    "retry-text": "Reintentar",
    "retry-label": "Reintentar {name}"
  });
  const upload = document.querySelector('sf-file-upload');
  const state = document.querySelector('#file-upload-import-state');
  if (!upload || upload.dataset.exampleReady === 'true') return;
  upload.dataset.exampleReady = 'true';
  const items = new Map(); // id → item

  const report = () => {
    state.textContent = `Archivos guardados: ${kept.size}`;
  };

  async function store(item) {
    const next = {...item, state: 'process', progress: 10};
    items.set(item.id, next);
    upload.setItems([...items.values()]); // se actualiza la barra
    try {
      if (item.file.size > 5 * 1024 * 1024) throw new Error('El archivo supera los 5 MB');
      await put(item.id, item.file);
      items.set(item.id, {...next, state: 'done', progress: 100});
    } catch (error) {
      items.set(item.id, {...next, state: 'error', errorMessage: error.message});
    }
    upload.setItems([...items.values()]);
    report();
  }

  upload.addEventListener('sf-file-upload-attached', async (event) => {
    const item = {...event.detail.item};
    items.set(item.id, item);
    await store(item);
  });

  upload.addEventListener('sf-file-upload-retry', (event) => {
    const item = items.get(event.detail.item.id);
    if (item) store({...item, state: 'process', progress: 0});
  });

  upload.addEventListener('sf-file-upload-detach', (event) => {
    const id = event.detail.item?.id ?? event.detail.id;
    items.delete(id);
    kept.delete(id);
    report();
  });
};

initialize();
