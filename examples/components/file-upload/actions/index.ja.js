// 一覧はアプリが管理します。setItems で項目を渡し、remove と retry のイベントを受けてアプリ独自のリクエストを送ります。
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  const upload = document.querySelector('.sf-file-upload');
  const output = document.querySelector('output');
  SF.FileUpload.setItems(upload, [
    {name: 'presentation.pdf', fileSize: '2.4 MB', progress: 65, state: 'process'},
    {name: 'report.pdf', fileSize: '1.7 MB', state: 'error', errorMessage: 'サーバーからの応答がありません'},
  ]);
  upload.addEventListener('sf-file-upload:retry', (event) => {
    output.value = `再送信：${event.detail.item.name}`;
  });
  upload.addEventListener('sf-file-upload:remove', (event) => {
    output.value = `一覧から削除しました：${event.detail.item.name}`;
  });
});
