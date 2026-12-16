(async () => {
  const ROWS = [
    {id: '1', title: '古树普洱，100 克', sku: 'PU-0107', status: '在售', stock: '34 件。', price: '890 卢布'},
    {id: '2', title: '奶香乌龙，50 克', sku: 'OL-0050', status: '在售', stock: '8 件。', price: '540 卢布'},
    {id: '3', title: '陶瓷茶壶，250 毫升', sku: 'TP-0250', status: '缺货', stock: '0', price: '2,400 卢布'},
    {id: '4', title: '阿里山佳叶龙茶，50 克', sku: 'GB-0012', status: '草稿', stock: '—', price: '1,150 卢布'},
    {id: '5', title: '寿眉白茶，100 克', sku: 'WH-0100', status: '在售', stock: '61 件。', price: '720 卢布'},
  ];
  const COLUMNS = [
    {key: 'title', label: '名称', list: 'title'},
    {key: 'sku', label: '货号', list: 'supporting'},
    {key: 'status', label: '状态', list: 'fact'},
    {key: 'stock', label: '库存', list: 'fact'},
    {key: 'price', label: '价格', list: 'fact'},
  ];
  const VIEWS = {all: '全部商品', drafts: '我的草稿', out: '缺货'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === '草稿') && (view !== 'out' || row.status === '缺货'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', '未找到结果');
    table.setAttribute('empty-description', '请移除筛选条件或更改搜索内容。');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // 保存的视图：菜单按钮位于筛选与列设置之后，最后一项为“另存为视图”。
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: '另存为视图…', icon: 'bookmark_add'},
  ];
  views.addEventListener('sf-button-select', (event) => {
    const id = event.detail?.id;
    if (!VIEWS[id]) return;
    view = id;
    views.setAttribute('text', VIEWS[id]);
    show();
  });
  $('#filter').items = [
    {type: 'group', text: '状态', items: [
      {id: 'st-sale', type: 'switch', text: '在售', value: true},
      {id: 'st-out', type: 'switch', text: '缺货', value: false},
      {id: 'st-draft', type: 'switch', text: '草稿', value: false},
    ]},
    {type: 'group', text: '价格', items: [{id: 'price', type: 'range', text: '上限', value: 3000, min: 0, max: 5000, step: 100, unit: '卢布'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: '列', items: [{id: 'columns', type: 'fields', text: '列', sortable: true, pinnable: true, options: [
      {id: 'title', text: '名称', checked: true, pinned: true},
      {id: 'sku', text: '货号', checked: true},
      {id: 'status', text: '状态', checked: true},
      {id: 'stock', text: '库存', checked: true},
      {id: 'price', text: '价格', checked: true},
      {id: 'brand', text: '制造商'},
      {id: 'changed', text: '修改时间'},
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
    $('#filter-button').setAttribute('text', state === 'filtered' ? '筛选 · 2' : '筛选');
    if (state === 'ready') show();
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === '在售');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', '未找到结果');
      table.setAttribute('empty-description', '请移除筛选条件或更改搜索内容。');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', '商品加载失败'); table.setAttribute('data-state', 'error'); }
  });
})();
