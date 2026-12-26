// 앱이 setItems로 목록을 전달하고 삭제와 재시도 이벤트에 맞춰
// 자체 요청을 보냅니다.
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'presentation.pdf', fileSize: '2,4 MB', progress: 65, state: 'process'},
    {name: 'report.pdf', fileSize: '1,7 MB', state: 'error', errorMessage: '서버가 응답하지 않았습니다'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `전송 다시 시도: ${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `목록에서 삭제됨: ${event.detail.item.name}`;
  });
});
