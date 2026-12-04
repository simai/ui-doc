// El componente genera la fila con setItems, igual que en este script.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'Informe.pdf', fileSize: '1,7 MB', state: 'error', errorMessage: 'el servidor no respondió'}]);
});
