// L’applicazione passa l’elenco a setItems e gestisce gli eventi remove
// e retry tramite le proprie richieste.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'presentation.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'},
    {name: 'report.pdf', fileSize: '1,7 MB', state: 'error', errorMessage: 'il server non ha risposto'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `Riprova a inviare: ${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `Rimosso dall’elenco: ${event.detail.item.name}`;
  });
});
