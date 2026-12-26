// 패널을 처음 열 때 문서 트리를 만듭니다. 페이지 로딩 중에는 긴 트리를 구성하지 않습니다.
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', '문서');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: '작업 시작', href: '#start'},
    {id: 'forms', label: '형태', href: '#forms'},
    {id: 'navigation', label: '탐색', href: '#navigation'},
    {id: 'overlays', label: '창과 패널', href: '#overlays'},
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
    state.textContent = `패널이 열렸습니다. ${opened} 한 번의 개방으로 나무가 지어졌습니다..`;
  });
};

initialize();
