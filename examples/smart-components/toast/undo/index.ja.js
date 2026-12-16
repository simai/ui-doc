// コンテナーはライブ領域です。各トーストは閉じられたときに自身を削除します。ページはトーストが消えるまで削除されたファイルを保持していますので、「元に戻す」機能でファイルを元に戻すことができます。
const list = document.querySelector('#toast-undo-files');
const container = document.querySelector('#toast-undo-container');
const button = document.querySelector('#toast-undo-delete');

button.addEventListener('click', async () => {
  const file = list.firstElementChild;
  if (!file) return;
  file.remove();
  await customElements.whenDefined('sf-toast');
  const toast = document.createElement('sf-toast');
  toast.setAttribute('status', 'info');
  toast.setAttribute('icon', 'delete');
  toast.setAttribute('heading', `${file.textContent} カート内`);
  toast.setAttribute('action-text', 'もどる');
  toast.setAttribute('action', 'undo');
  toast.setAttribute('duration', '8000');
  toast.setAttribute('close-label', 'メッセージを閉じます');
  container.append(toast);

  const restoreFile = () => {
    list.prepend(file);
    toast.close();
  };
  toast.onAction((action) => {
    if (action === 'undo') restoreFile();
  });
  toast.onClose(() => console.log('メッセージが閉じられました'));
});
