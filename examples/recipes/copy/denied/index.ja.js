// この拒否はシミュレーションです。そのため、フレームはクリップボードとリターンを保持し、クリップボードアクセスがない場合のようなページのように動作します。
const button = document.querySelector('sf-button-copy');
button.addEventListener('click', () => {
  const clipboard = navigator.clipboard;
  const writeText = clipboard?.writeText;
  const execCommand = document.execCommand;
  if (clipboard) clipboard.writeText = () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError'));
  document.execCommand = () => false;
  setTimeout(() => {
    if (clipboard) delete clipboard.writeText;
    if (clipboard && clipboard.writeText !== writeText) clipboard.writeText = writeText;
    document.execCommand = execCommand;
  }, 1000);
}, true);

// ボタンがキーを選択し、その上にあるキーをコピーしていることを示しています。ページは、クリップボードに表示されている内容のみを記述しています。
button.addEventListener('sf-button-copy-copy-failed', (event) => {
  document.querySelector('[data-buffer]').textContent = `ブロガーは拒否 (${event.detail.code})`;
});
