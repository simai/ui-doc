// 首次打开面板时才加载文档树，避免在页面初始化时生成整棵树。
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', '文档');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: '入门', href: '#start'},
    {id: 'forms', label: '表单', href: '#forms'},
    {id: 'navigation', label: '导航', href: '#navigation'},
    {id: 'overlays', label: '弹窗与面板', href: '#overlays'},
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
    state.textContent = `面板已打开 ${opened} 次；导航树仅在首次打开时构建。`;
  });
};

initialize();
