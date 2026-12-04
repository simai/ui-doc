// Der Dokumentationsbaum wird erst beim ersten Öffnen der Seitenleiste aufgebaut.
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', 'Dokumentation');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: 'Erste Schritte', href: '#start'},
    {id: 'forms', label: 'Formulare', href: '#forms'},
    {id: 'navigation', label: 'Navigation', href: '#navigation'},
    {id: 'overlays', label: 'Dialoge und Seitenleisten', href: '#overlays'},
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
    state.textContent = `Öffnung Nr. ${opened}. Der Baum wurde beim ersten Öffnen aufgebaut.`;
  });
};

initialize();
