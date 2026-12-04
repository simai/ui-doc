// 此行由组件通过 setItems 渲染，与脚本中的实际效果相同。
const ready = (run) => (window.SF?.FileUpload?.setItems ? run() : requestAnimationFrame(() => ready(run)));

ready(() => {
  SF.FileUpload.setItems(document.querySelector('.sf-file-upload'), [{name: 'report.pdf', fileSize: '1.7 MB', state: 'error', errorMessage: '服务器未响应'}]);
});
