// Die Komponente zeichnet die Zeile mit setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'report.pdf', fileSize: '1,7 MB', state: 'error', errorMessage: 'Der Server hat keine Antwort gegeben'}]);
});
