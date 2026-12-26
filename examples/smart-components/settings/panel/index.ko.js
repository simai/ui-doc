// look="panel"에서 필터는 적용 버튼을 사용하고 열 목록은 변경 즉시 적용합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: '상태', items: [
      {id: 'sale', type: 'switch', text: '판매에 관한', value: true},
      {id: 'out', type: 'switch', text: '재고 없음', value: false},
      {id: 'draft', type: 'switch', text: '초안', value: false},
    ]},
    {type: 'group', text: '가격', items: [{id: 'price', type: 'range', text: '최대', value: 3000, min: 0, max: 5000, step: 100, unit: 'RUB'}]},
  ];
  columns.items = [
    {type: 'group', text: '열', items: [{id: 'columns', type: 'fields', text: '열', sortable: true, pinnable: true, options: [
      {id: 'title', text: '이름', checked: true, pinned: true},
      {id: 'sku', text: '아티큘', checked: true},
      {id: 'status', text: '상태', checked: true},
      {id: 'stock', text: '잔여', checked: true},
      {id: 'price', text: '가격', checked: true},
      {id: 'brand', text: '제조업체'},
      {id: 'changed', text: '변경된 설정'},
    ]}]},
    {type: 'group', text: '순서', items: [{id: 'sort', type: 'choice', text: '처음', value: 'new', options: [{id: 'new', text: '신규'}, {id: 'cheap', text: '저렴한'}, {id: 'name', text: '이름순'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = '필터가 적용되었습니다..'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = '스피커가 변경되었습니다..'; });
};

initialize();
