// Il componente genera la riga a partire dai dati passati a setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'presentation.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'}]);
});
