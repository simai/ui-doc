const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.notify muestra tres notificaciones. Cada una emite primero el evento sf-notification.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-notification', (event) => log('sf-notification', event.detail));
  document.getElementById('notify-success').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'Cambios guardados', text: 'Todos los participantes ya pueden verlos.', source: 'example'});
  });
  document.getElementById('notify-error').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'No se pudo enviar', text: 'Comprueba la conexión e inténtalo de nuevo.', source: 'example'});
  });
  document.getElementById('notify-action').addEventListener('click', () => {
    SF.notify({
      status: 'info',
      title: 'Registro archivado',
      action: {label: 'Restaurar', onSelect: (record) => log('action', {id: record.id, label: 'Restaurar'})},
      duration: 0,
      source: 'example',
    });
  });
};

start();
