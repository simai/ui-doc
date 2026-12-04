// 「ボタンの名称」は、各ボタンをスクリーンリーダーが読み上げる内容を表示します。「クリップボード」は、操作によってクリップボードに登録された内容を表示します。
const showNames = async () => {
  await customElements.whenDefined('sf-button-copy');
  requestAnimationFrame(() => {
    const names = [...document.querySelectorAll('sf-button-copy')].map((host) => host.querySelector('button')?.getAttribute('aria-label') || host.getAttribute('label') || 'コピー');
    document.querySelector('[data-names]').textContent = names.map((name) => `「${name}」`).join(', ');
  });
};

document.addEventListener('sf-button-copy-copied', (event) => {
  const buffer = document.querySelector('[data-buffer]');
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  buffer.replaceChildren(code);
});

showNames();
