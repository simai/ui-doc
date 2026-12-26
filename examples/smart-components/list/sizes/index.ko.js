// 같은 데이터를 세 가지 행 크기로 표시합니다.
const rows = [
  {id: 's1', text: '초대 메일', supporting: '템플릿', icon: 'mail'},
  {id: 's2', text: '청구서', supporting: '템플릿', icon: 'receipt'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  for (const list of document.querySelectorAll('[data-list-sizes-example]')) {
    if (list.dataset.exampleReady === 'true') continue;
    list.dataset.exampleReady = 'true';
    list.setItems({items: rows, options: {hasMore: false}});
  }
};

initialize();
