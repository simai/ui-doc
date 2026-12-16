// El componente genera la fila con setItems, igual que en este script.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'Presentación.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'}]);
});
