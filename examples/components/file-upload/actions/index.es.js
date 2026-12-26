// La aplicación gestiona la lista: proporciona los elementos con setItems y
// responde a los eventos remove y retry con sus propias solicitudes.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'Presentación.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'},
    {name: 'Informe.pdf', fileSize: '1,7 MB', state: 'error', errorMessage: 'el servidor no respondió'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `Reintentando la transferencia: ${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `Eliminado de la lista: ${event.detail.item.name}`;
  });
});
