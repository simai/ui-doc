// «バッファ」には、プレスがクリップボードに貼り付けた値が表示されます。フィールドが収容できる範囲だけではなく、全体の値が表示されます。
document.addEventListener('sf-button-copy-copied', (event) => {
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(code);
});
