// Charge l’arborescence à la première ouverture du panneau.
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', 'Documentation');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: 'Premiers pas', href: '#start'},
    {id: 'forms', label: 'Formulaires', href: '#forms'},
    {id: 'navigation', label: 'Navigation', href: '#navigation'},
    {id: 'overlays', label: 'Boîtes de dialogue et panneaux', href: '#overlays'},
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
    state.textContent = `Nombre d’ouvertures : ${opened}. L’arborescence a été chargée à la première ouverture.`;
  });
};

initialize();
