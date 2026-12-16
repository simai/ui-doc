// El componente genera cada fila con setItems, igual que en este script.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  document.querySelectorAll('.sf-file-upload').forEach((upload) => {
    SF.FileUpload.setItems(upload, [{name: 'Presentación.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'}]);
  });
});
