// “剪贴板内容”显示复制的完整值，而不仅是字段内可见的部分。
document.addEventListener('sf-button-copy-copied', (event) => {
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(code);
});
