// يرسم المكوّن الصفوف من البيانات التي يتلقّاها عبر setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  document.querySelectorAll('.sf-file-upload').forEach((upload) => {
    SF.FileUpload.setItems(upload, [{name: 'presentation.pdf', fileSize: '٢٫٤ م.ب.', progress: 65, state: 'process'}]);
  });
});
