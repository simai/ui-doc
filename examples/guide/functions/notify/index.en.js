const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.notify with three statuses; every message is announced with sf-notification first.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-notification', (event) => log('sf-notification', event.detail));
  document.getElementById('notify-success').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'Changes saved', text: 'All members can see them.', source: 'example'});
  });
  document.getElementById('notify-error').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'Unable to send', text: 'Check your connection and try again.', source: 'example'});
  });
  document.getElementById('notify-action').addEventListener('click', () => {
    SF.notify({
      status: 'info',
      title: 'Record moved to the archive',
      action: {label: 'Undo', onSelect: (record) => log('action', {id: record.id, label: 'Undo'})},
      duration: 0,
      source: 'example',
    });
  });
};

start();
