// The list is the application's: it hands the items over with setItems and
// answers the remove and retry events with its own requests.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'presentation.pdf', fileSize: '2.4 MB', progress: 65, state: 'process'},
    {name: 'report.pdf', fileSize: '1.7 MB', state: 'error', errorMessage: 'server did not respond'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `Retry transfer: ${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `Removed from the list: ${event.detail.item.name}`;
  });
});
