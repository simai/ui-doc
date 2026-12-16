// Il componente genera la riga a partire dai dati passati a setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'report.pdf', fileSize: '1,7 MB', state: 'error', errorMessage: 'il server non ha risposto'}]);
});
