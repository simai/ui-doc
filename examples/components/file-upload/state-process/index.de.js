// Die Komponente zeichnet die Zeile mit setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'presentation.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'}]);
});
