// A planilha é preenchida quando o painel é aberto, não com a página: uma árvore de documentação extensa não custa nada até que alguém a solicite.
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', 'Documentação');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: 'Primeiros passos', href: '#start'},
    {id: 'forms', label: 'Formulários', href: '#forms'},
    {id: 'navigation', label: 'Navegação', href: '#navigation'},
    {id: 'overlays', label: 'Janelas e painéis', href: '#overlays'},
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
    state.textContent = `Paneis abertos ${opened} vez; a árvore é construída na primeira abertura.`;
  });
};

initialize();
