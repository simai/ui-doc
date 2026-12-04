// “按钮名称”列出读屏软件播报的各按钮名称。
const showNames = async () => {
  await customElements.whenDefined('sf-button-copy');
  requestAnimationFrame(() => {
    const names = [...document.querySelectorAll('sf-button-copy')].map((host) => host.querySelector('button')?.getAttribute('aria-label') || host.getAttribute('label') || '复制');
    document.querySelector('[data-names]').textContent = names.map((name) => `“${name}”`).join('、');
  });
};

showNames();
