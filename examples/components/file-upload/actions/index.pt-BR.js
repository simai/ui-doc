// A aplicação fornece os itens com setItems e faz suas próprias solicitações
// em resposta aos eventos de remoção e de nova tentativa.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'presentation.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'},
    {name: 'report.pdf', fileSize: '1,7 MB', state: 'error', errorMessage: 'o servidor não respondeu'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `Reenviando: ${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `Removido da lista: ${event.detail.item.name}`;
  });
});
