// 这里列出屏幕阅读器为每个按钮读出的名称。
// 此处显示按钮写入剪贴板的内容。
const showNames = async () => {
  await customElements.whenDefined('sf-button-copy');
  requestAnimationFrame(() => {
    const names = [...document.querySelectorAll('sf-button-copy')].map((host) => host.querySelector('button')?.getAttribute('aria-label') || host.getAttribute('label') || '复制');
    document.querySelector('[data-names]').textContent = names.map((name) => `“${name}”`).join('、');
  });
};

document.addEventListener('sf-button-copy-copied', (event) => {
  const buffer = document.querySelector('[data-buffer]');
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  buffer.replaceChildren(code);
});

showNames();
