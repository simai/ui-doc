const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// Tre stati con SF.notify. Ogni notifica è preceduta dall’evento sf-notification.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-notification', (event) => log('sf-notification', event.detail));
  document.getElementById('notify-success').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'Modifiche salvate', text: 'Le modifiche sono visibili a tutti i partecipanti.', source: 'example'});
  });
  document.getElementById('notify-error').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Invio non riuscito', text: 'Controlla la connessione e riprova.', source: 'example'});
  });
  document.getElementById('notify-action').addEventListener('click', () => {
    SF.notify({
      status: 'info',
      title: 'Voce archiviata',
      action: {label: 'Ripristina', onSelect: (record) => log('action', {id: record.id, label: 'Ripristina'})},
      duration: 0,
      source: 'example',
    });
  });
};

start();
