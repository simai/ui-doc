const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.notify mit drei Statuswerten. Jede Meldung wird zunächst über sf-notification angekündigt.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-notification', (event) => log('sf-notification', event.detail));
  document.getElementById('notify-success').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'Änderungen gespeichert', text: 'Alle Teilnehmenden können die Änderungen jetzt sehen.', source: 'example'});
  });
  document.getElementById('notify-error').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Senden fehlgeschlagen', text: 'Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.', source: 'example'});
  });
  document.getElementById('notify-action').addEventListener('click', () => {
    SF.notify({
      status: 'info',
      title: 'Eintrag archiviert',
      action: {label: 'Rückgängig', onSelect: (record) => log('action', {id: record.id, label: 'Rückgängig'})},
      duration: 0,
      source: 'example',
    });
  });
};

start();
