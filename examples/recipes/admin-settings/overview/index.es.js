// Cada sección de configuración del sitio tiene un formulario sf-form.
// El formulario muestra debajo del campo si el sitio usa un valor propio o
// si está bloqueado en un nivel superior. Permite restaurar el valor común.
// «Guardar» indica actividad y luego muestra «Guardado a las HH:MM».
// Si quedan cambios al seguir un enlace, se pide confirmar la salida.
// La página gestiona la confirmación de riesgo, la respuesta del servidor y la publicación.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Antes de guardar un valor de riesgo, muestra qué cambiará (C159 (1), (4)).
const askDanger = async () => {
  const box = document.createElement('div');
  box.innerHTML = `<sf-modal size="question" heading="¿Guardar este cambio de riesgo?"><div slot="content">
    <sf-confirm appearance="window" status="danger" question="¿Guardar este cambio de riesgo?"
      consequence="Al activar el mantenimiento, los visitantes verán «Mantenimiento en curso»." accept-text="Guardar" decline-text="Cancelar"></sf-confirm></div></sf-modal>`;
  document.body.append(box);
  const modal = box.firstElementChild;
  // Obtén la referencia antes de open(): el diálogo mueve su contenido al final de la página.
  const confirm = modal.querySelector('sf-confirm');
  await window.SF.whenDefined(['modal', 'confirm']);
  modal.open();
  const accepted = await new Promise((resolve) => {
    confirm.addEventListener('sf-confirm-answer', (event) => resolve(Boolean(event.detail?.accepted)), {once: true});
    modal.addEventListener('sf-modal-close', () => resolve(false), {once: true});
  });
  modal.close();
  setTimeout(() => box.remove(), 400);
  return accepted;
};

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form', 'alert-bar', 'modal', 'confirm-change']);
  const form = document.querySelector('#admin-settings-form');
  const bar = document.querySelector('#admin-settings-bar');
  const publish = document.querySelector('#admin-settings-publish');
  const change = document.querySelector('#admin-settings-change');

  // La página gestiona «Guardar» y mantiene ocupado el formulario hasta que recibe la respuesta.
  form.addEventListener('sf-form-submit', async (event) => {
    event.preventDefault();
    const value = event.detail.value;
    if (value.maint === true && !(await askDanger())) return;
    form.busy = true;
    await sleep(700);
    form.saved();
    docara.example.log('saved', {value, inherited: event.detail.inherited});
  });
  form.addEventListener('sf-form-reset-field', (event) => docara.example.log('reset-field', event.detail));
  form.addEventListener('sf-form-leave', (event) => docara.example.log('leave', event.detail));

  // «Vista previa» compara el valor anterior y el nuevo. «Publicar» aplica los cambios.
  const done = () => { bar.items = []; docara.example.log('published', {}); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => {
    if (event.detail?.id !== 'publish') return;
    event.preventDefault();
    publish.open();
  });
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'publish') done();
  });
  change.addEventListener('sf-confirm-change-answer', async (event) => {
    if (!event.detail?.accepted) { publish.close(); return; }
    await sleep(500);
    change.setAttribute('state', 'accepted');
    publish.close();
    done();
  });
};

start();
