// 「バッファ」は、報道機関がクリップボードに掲載した内容を示します。このイベントにはテキストが含まれています。
document.addEventListener('sf-button-copy-copied', (event) => {
  const buffer = document.querySelector('[data-buffer]');
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  buffer.replaceChildren(code);
});
