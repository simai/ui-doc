(async () => {
  const ROWS = [
    {id: '1', title: '고목 보이차, 100 g', sku: 'PU-0107', status: '판매 중', stock: '34개', price: '890 RUB'},
    {id: '2', title: '밀크 우롱차, 50 g', sku: 'OL-0050', status: '판매 중', stock: '8개', price: '540 RUB'},
    {id: '3', title: '도자기 주전자, 250 mL', sku: 'TP-0250', status: '품절', stock: '0', price: '2,400 RUB'},
    {id: '4', title: '아리산 가바차, 50 g', sku: 'GB-0012', status: '초안', stock: '—', price: '1,150 RUB'},
    {id: '5', title: '수미 백차, 100 g', sku: 'WH-0100', status: '판매 중', stock: '61개', price: '720 RUB'},
  ];
  const COLUMNS = [
    {key: 'title', label: '이름', list: 'title'},
    {key: 'sku', label: '품번', list: 'supporting'},
    {key: 'status', label: '상태', list: 'fact'},
    {key: 'stock', label: '재고', list: 'fact'},
    {key: 'price', label: '가격', list: 'fact'},
  ];
  const VIEWS = {all: '전체 상품', drafts: '내 초안', out: '품절'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === '초안') && (view !== 'out' || row.status === '품절'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', '검색 결과가 없습니다');
    table.setAttribute('empty-description', '필터 조건을 해제하거나 검색어를 변경하세요.');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // 저장된 보기 메뉴는 필터와 열 설정 바로 뒤에 둡니다. ‘보기로 저장’은 메뉴의 마지막 항목입니다.
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: '보기로 저장…', icon: 'bookmark_add'},
  ];
  views.addEventListener('sf-button-select', (event) => {
    const id = event.detail?.id;
    if (!VIEWS[id]) return;
    view = id;
    views.setAttribute('text', VIEWS[id]);
    show();
  });
  $('#filter').items = [
    {type: 'group', text: '상태', items: [
      {id: 'st-sale', type: 'switch', text: '판매 중', value: true},
      {id: 'st-out', type: 'switch', text: '품절', value: false},
      {id: 'st-draft', type: 'switch', text: '초안', value: false},
    ]},
    {type: 'group', text: '가격', items: [{id: 'price', type: 'range', text: '까지', value: 3000, min: 0, max: 5000, step: 100, unit: '₽'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: '열', items: [{id: 'columns', type: 'fields', text: '열', sortable: true, pinnable: true, options: [
      {id: 'title', text: '이름', checked: true, pinned: true},
      {id: 'sku', text: '품번', checked: true},
      {id: 'status', text: '상태', checked: true},
      {id: 'stock', text: '재고', checked: true},
      {id: 'price', text: '가격', checked: true},
      {id: 'brand', text: '제조사'},
      {id: 'changed', text: '수정일'},
    ]}]},
  ];
  $('#search').addEventListener('input', () => {
    query = String($('#search').value ?? '').trim().toLowerCase();
    show();
  });
  $('#layout').addEventListener('sf-button-group-change', (event) => table.setAttribute('layout', event.detail?.value ?? 'table'));
  $('#table-state').addEventListener('sf-button-group-change', (event) => {
    const state = event.detail?.value;
    table.setAttribute('data-state', 'auto');
    $('#filter-button').setAttribute('text', state === 'filtered' ? '필터 · 2' : '필터');
    if (state === 'ready') show();
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === '판매 중');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', '검색 결과가 없습니다');
      table.setAttribute('empty-description', '필터 조건을 해제하거나 검색어를 변경하세요.');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', '상품을 불러올 수 없습니다.'); table.setAttribute('data-state', 'error'); }
  });
})();
