// Le composant dessine toutes les lignes lorsque le script appelle setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  document.querySelectorAll('.sf-file-upload').forEach((upload) => {
    SF.FileUpload.setItems(upload, [{name: 'presentation.pdf', fileSize: '2,4 Mo', progress: 65, state: 'process'}]);
  });
});
