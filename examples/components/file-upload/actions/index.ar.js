// يدير التطبيق القائمة ويمرّر العناصر باستخدام setItems، ثم يعالج حدثي الحذف وإعادة المحاولة بطلباته الخاصة.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'presentation.pdf', fileSize: '٢٫٤ م.ب.', progress: 65, state: 'process'},
    {name: 'report.pdf', fileSize: '١٫٧ م.ب.', state: 'error', errorMessage: 'لم يستجب الخادم'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `إعادة محاولة النقل: ${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `أُزيل من القائمة: ${event.detail.item.name}`;
  });
});
