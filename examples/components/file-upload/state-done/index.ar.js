// يرسم المكوّن الصفّ من البيانات التي يتلقّاها عبر setItems.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'logo.svg', fileSize: '٨٤ ك.ب.', state: 'done'}]);
});
