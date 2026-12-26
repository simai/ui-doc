// パネルが開かれたとき、シートが埋められる。ページではなく、ページが求められるまで、長いドキュメントツリーはコストを一切発生させない。
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', 'ドキュメント');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: '作業の開始', href: '#start'},
    {id: 'forms', label: 'フォーム', href: '#forms'},
    {id: 'navigation', label: 'ナビゲーション', href: '#navigation'},
    {id: 'overlays', label: 'ウィンドウとパネル', href: '#overlays'},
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
    state.textContent = `パネルが開かれています ${opened} 1回目の開閉時に木構造が構築されます.`;
  });
};

initialize();
