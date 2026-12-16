// 应用持有列表，通过 setItems 提供数据，在收到删除或重试事件时发送相应请求。
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'presentation.pdf', fileSize: '2.4 MB', progress: 65, state: 'process'},
    {name: 'report.pdf', fileSize: '1.7 MB', state: 'error', errorMessage: '服务器未响应'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `重新上传：${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `已从列表移除：${event.detail.item.name}`;
  });
});
