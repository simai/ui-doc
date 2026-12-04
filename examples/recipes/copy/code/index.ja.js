// 「バッファに表示される」とは、報道がクリップボードに掲載した内容を示し、行番号なしのコマンドを表示します。
document.addEventListener('sf-button-copy-copied', (event) => {
  const text = document.createElement('pre');
  text.className = 'm-0';
  text.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(text);
});
