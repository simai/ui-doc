// 本例模拟框架内页面无剪贴板权限的情况：阻止本次操作写入剪贴板，同时禁用后备复制方式。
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

// 按钮负责选中密钥并提示复制快捷键，下方仅显示剪贴板状态。
button.addEventListener('sf-button-copy-copy-failed', (event) => {
  document.querySelector('[data-buffer]').textContent = `没有复制内容：浏览器拒绝了请求（${event.detail.code}）`;
});
