// Émettre trois types de notifications. Chaque message est d’abord annoncé par sf-notification.
const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-notification', (event) => log('sf-notification', event.detail));
  document.getElementById('notify-success').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'Modifications enregistrées', text: 'Tous les participants peuvent désormais les voir.', source: 'example'});
  });
  document.getElementById('notify-error').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Échec de l’envoi', text: 'Vérifiez votre connexion et réessayez.', source: 'example'});
  });
  document.getElementById('notify-action').addEventListener('click', () => {
    SF.notify({
      status: 'info',
      title: 'L’entrée a été archivée',
      action: {label: 'Rétablir', onSelect: (record) => log('action', {id: record.id, label: 'Rétablir'})},
      duration: 0,
      source: 'example',
    });
  });
};

start();
