// 페이지가 메뉴를 표시하거나 숨기고 버튼으로 포커스를 돌려줍니다.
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
    if (!layer.hidden) return hide('메뉴가 숨겨져 있습니다..');
    layer.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    result.textContent = '메뉴가 공개되었습니다..';
    await customElements.whenDefined('sf-menu-context');
    await menu.whenRendered();
    if (!layer.hidden) menu.focus();
  });
  layer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hide('메뉴는 키를 사용하여 숨겨집니다. Escape.');
  });
  layer.addEventListener('click', (event) => {
    const item = event.target.closest('sf-button');
    if (item) hide(`선택됨: ${item.getAttribute('text')}.`);
  });
});
