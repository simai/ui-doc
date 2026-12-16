// setItems가 컴포넌트의 마크업으로 각 행을 그립니다.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  document.querySelectorAll('.sf-file-upload').forEach((upload) => {
    SF.FileUpload.setItems(upload, [{name: 'presentation.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'}]);
  });
});
