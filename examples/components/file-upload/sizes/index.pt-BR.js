// O componente desenha as linhas a partir dos itens fornecidos a setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  document.querySelectorAll('.sf-file-upload').forEach((upload) => {
    SF.FileUpload.setItems(upload, [{name: 'presentation.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'}]);
  });
});
