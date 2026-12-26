// Die Seite blendet das Menü ein und aus und setzt den Fokus auf die öffnende Schaltfläche zurück.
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
    if (!layer.hidden) return hide('Das Menü versteckt.');
    layer.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    result.textContent = 'Menu offen.';
    await customElements.whenDefined('sf-menu-context');
    await menu.whenRendered();
    if (!layer.hidden) menu.focus();
  });
  layer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hide('Das Menü versteckt mit Tasten Escape.');
  });
  layer.addEventListener('click', (event) => {
    const item = event.target.closest('sf-button');
    if (item) hide(`ausgewählt: ${item.getAttribute('text')}.`);
  });
});
