// 두 목록은 동일한 세 사이트를 보여 줍니다. 첫 목록은 문제가 있는 사이트만 표시하고 둘째 목록은 모든 행에 상태 배지를 붙입니다.
const rows = [
  {id: 'a', text: '상점', supporting: 'nord-wind.ru', icon: 'storefront'},
  {id: 'b', text: '블로그', supporting: 'travel-notes.ru', icon: 'article', badge: {text: '인증서', tone: 'warning'}},
  {id: 'c', text: '비즈니스 카드', supporting: 'simai.example', icon: 'language'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const good = document.querySelector('#rows-do');
  const bad = document.querySelector('#rows-dont');
  if (!good || good.dataset.exampleReady === 'true') return;
  good.dataset.exampleReady = 'true';
  good.setItems({items: rows, options: {hasMore: false}});
  bad.setItems({items: rows.map((row) => ({...row, badge: row.badge ?? {text: '작동하는', tone: 'success'}})), options: {hasMore: false}});
};

initialize();
