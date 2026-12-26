// setItems を呼んで、コンポーネント自身にこの行を描画させます。
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'logo.svg', fileSize: '84 KB', state: 'done'}]);
});
