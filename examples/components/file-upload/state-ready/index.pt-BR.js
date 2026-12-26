// O componente desenha a linha a partir do item fornecido a setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'contract.docx', fileSize: '312 KB', state: 'ready'}]);
});
