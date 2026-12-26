const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer', 'input-textarea']);
  const drawer = document.querySelector('#drawer-example-note');
  // El cajón muestra su contenido en su propio panel, por lo que el campo se encuentra por id.
  const note = document.querySelector('#drawer-note-text');
  const warning = document.querySelector('#drawer-note-warning');
  const saved = document.querySelector('#drawer-note-saved');
  let savedText = note.value;

  // El cajón sólo lleva la bandera; la página decide lo que no está guardado.
  note.addEventListener('input', () => {
    drawer.unsaved = note.value !== savedText;
    if (!drawer.unsaved) warning.textContent = '';
  });

  // Cada petición cercana pregunta primero: la cruz, Escape, el telón de fondo, close().
  drawer.onBeforeClose((event) => {
    if (!event.detail.unsaved) return;
    event.preventDefault();
    warning.textContent = 'Hay cambios sin guardar. Guárdalos o pulsa «Descartar cambios».';
  });

  const finish = () => {
    drawer.unsaved = false;
    warning.textContent = '';
    drawer.close();
  };
  document.querySelector('#drawer-note-save').addEventListener('click', () => {
    savedText = note.value;
    saved.textContent = `Nota: «${savedText}».`;
    finish();
  });
  document.querySelector('#drawer-note-discard').addEventListener('click', () => {
    note.value = savedText;
    finish();
  });
};

start();
