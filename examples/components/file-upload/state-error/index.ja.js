// setItems を呼んで、コンポーネント自身にこの行を描画させます。
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'report.pdf', fileSize: '1.7 MB', state: 'error', errorMessage: 'サーバーからの応答がありません'}]);
});
