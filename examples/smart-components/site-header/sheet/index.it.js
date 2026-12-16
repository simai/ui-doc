// Il pannello crea l’albero della documentazione solo alla prima apertura.
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', 'Documentazione');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: 'Primi passi', href: '#start'},
    {id: 'forms', label: 'Moduli', href: '#forms'},
    {id: 'navigation', label: 'Navigazione', href: '#navigation'},
    {id: 'overlays', label: 'Finestre e pannelli', href: '#overlays'},
  ]));
  return menu;
};

const initialize = async () => {
  await customElements.whenDefined('sf-header-site');
  const header = document.querySelector('#site-header-sheet');
  const state = document.querySelector('#site-header-sheet-state');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';
  let opened = 0;

  header.addEventListener('sf-header-site-opened', () => {
    opened += 1;
    const sheet = header.querySelector('[slot="sheet"]');
    if (!sheet.childElementCount) sheet.replaceChildren(buildDocumentationTree());
    state.textContent = `Aperture del pannello: ${opened}. L’albero è stato creato alla prima apertura.`;
  });
};

initialize();
