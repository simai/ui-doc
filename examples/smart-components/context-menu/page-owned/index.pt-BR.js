// A página exibe e oculta o menu e retorna o foco para seu botão.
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
    if (!layer.hidden) return hide('Menu oculto.');
    layer.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    result.textContent = 'Menu aberto.';
    await customElements.whenDefined('sf-menu-context');
    await menu.whenRendered();
    if (!layer.hidden) menu.focus();
  });
  layer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hide('Menu fechado com Escape.');
  });
  layer.addEventListener('click', (event) => {
    const item = event.target.closest('sf-button');
    if (item) hide(`Ação selecionada: ${item.getAttribute('text')}.`);
  });
});
