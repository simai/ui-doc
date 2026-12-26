// The sheet is filled when the panel has opened, not with the page: a long
// documentation tree costs nothing until someone asks for it.
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', 'Documentation');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: 'Getting started', href: '#start'},
    {id: 'forms', label: 'Forms', href: '#forms'},
    {id: 'navigation', label: 'Navigation', href: '#navigation'},
    {id: 'overlays', label: 'Dialogs and panels', href: '#overlays'},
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
    state.textContent = `Panel opened ${opened} times. The tree was built the first time the panel opened.`;
  });
};

initialize();
