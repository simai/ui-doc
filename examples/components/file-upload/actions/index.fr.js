// L’application gère la liste : elle transmet les éléments avec setItems et
// envoie ses propres requêtes en réponse aux événements remove et retry.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'presentation.pdf', fileSize: '2,4 Mo', progress: 65, state: 'process'},
    {name: 'report.pdf', fileSize: '1,7 Mo', state: 'error', errorMessage: 'le serveur n’a pas répondu'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `Nouvelle tentative d’envoi : ${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `Retiré de la liste : ${event.detail.item.name}`;
  });
});
