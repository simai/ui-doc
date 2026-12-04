// 빈 섹션의 첫 화면은 비어 있는 이유와 지금 할 수 있는 행동 하나를 보여 줍니다. 상품을 추가하면 첫 상품과 개수가 표시되고 헤더에 ‘추가’가 나타납니다. ‘처음부터 시작’은 빈 상태로 돌아갑니다.
const initialize = async () => {
  await Promise.all(['sf-empty-state', 'sf-list', 'sf-header-page', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const header = document.querySelector('#first-header');
  const empty = document.querySelector('#first-empty');
  const state = document.querySelector('#first-state');
  const list = document.querySelector('#first-list');
  const reset = document.querySelector('#first-reset');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  // 헤더는 초기화할 때 슬롯을 읽으므로 ‘추가’ 버튼은 처음부터 마크업에 둡니다. 첫 상품을 추가한 뒤 버튼을 표시합니다.
  const add = document.querySelector('#first-add');

  state.addEventListener('click', (event) => {
    if (!event.target.closest('sf-button')) return;
    list.setItems({items: [{id: 'p1', text: '노스윈드 보온 머그', supporting: '1,290 RUB · 초안', icon: 'inventory_2'}], options: {hasMore: false}});
    empty.hidden = true;
    list.hidden = false;
    reset.hidden = false;
    header.setAttribute('count', '1');
    add.hidden = false;
    docara.example.log('add', {first: true});
  });
  reset.addEventListener('click', () => {
    empty.hidden = false;
    list.hidden = true;
    reset.hidden = true;
    header.removeAttribute('count');
    add.hidden = true;
    state.querySelector('sf-button')?.focus();
  });
};

initialize();
