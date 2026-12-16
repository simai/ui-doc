// setItems가 컴포넌트의 마크업으로 행을 그립니다.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'report.pdf', fileSize: '1,7 MB', state: 'error', errorMessage: '서버가 응답하지 않았습니다'}]);
});
