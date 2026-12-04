// La hoja se llena cuando el panel se ha abierto, no con la página: un árbol de documentación largo no cuesta nada hasta que alguien lo pide.
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', 'Documentación');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: 'Inicio de trabajo', href: '#start'},
    {id: 'forms', label: 'Formularios', href: '#forms'},
    {id: 'navigation', label: 'Navegación', href: '#navigation'},
    {id: 'overlays', label: 'Ventanas y paneles', href: '#overlays'},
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
    state.textContent = `Panel abierto ${opened} raz; el árbol se construye al abrirse por primera vez.`;
  });
};

initialize();
