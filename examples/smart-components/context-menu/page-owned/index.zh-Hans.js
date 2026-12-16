// 页面控制菜单的显示和隐藏，并将焦点移回按钮。
document.querySelectorAll('[data-context-menu-demo="page-owned"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const opener = demo.querySelector('#file-menu-button');
  const layer = demo.querySelector('#file-menu-layer');
  const menu = layer.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const hide = (text) => {
    layer.hidden = true;
    opener.setAttribute('aria-expanded', 'false');
    opener.focus();
    result.textContent = text;
  };
  opener.addEventListener('click', async () => {
    if (!layer.hidden) return hide('菜单已隐藏。');
    layer.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    result.textContent = '菜单已打开。';
    await customElements.whenDefined('sf-menu-context');
    await menu.whenRendered();
    if (!layer.hidden) menu.focus();
  });
  layer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hide('按下 Escape 键后菜单已隐藏。');
  });
  layer.addEventListener('click', (event) => {
    const item = event.target.closest('sf-button');
    if (item) hide(`已选择：${item.getAttribute('text')}.`);
  });
});
