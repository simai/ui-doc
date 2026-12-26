// Le composant dessine la ligne lorsque le script appelle setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'report.pdf', fileSize: '1,7 Mo', state: 'error', errorMessage: 'le serveur n’a pas répondu'}]);
});
