// Le composant dessine la ligne lorsque le script appelle setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'contract.docx', fileSize: '312 ko', state: 'ready'}]);
});
