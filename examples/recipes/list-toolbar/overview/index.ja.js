(async () => {
  const ROWS = [
    {id: '1', title: '古樹プーアル茶 100 g', sku: 'PU-0107', status: '販売中', stock: '34個', price: '890円'},
    {id: '2', title: 'ミルクウーロン茶 50 g', sku: 'OL-0050', status: '販売中', stock: '8個', price: '540円'},
    {id: '3', title: '陶器の急須 250 mL', sku: 'TP-0250', status: '在庫なし', stock: '0', price: '2,400円'},
    {id: '4', title: '阿里山ギャバ茶 50 g', sku: 'GB-0012', status: '下書き', stock: '—', price: '1,150円'},
    {id: '5', title: '寿眉白茶 100 g', sku: 'WH-0100', status: '販売中', stock: '61個', price: '720円'},
  ];
  const COLUMNS = [
    {key: 'title', label: '商品名', list: 'title'},
    {key: 'sku', label: '品番', list: 'supporting'},
    {key: 'status', label: 'ステータス', list: 'fact'},
    {key: 'stock', label: '在庫数', list: 'fact'},
    {key: 'price', label: '価格', list: 'fact'},
  ];
  const VIEWS = {all: 'すべての商品', drafts: '自分の下書き', out: '在庫なし'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === '下書き') && (view !== 'out' || row.status === '在庫なし'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', '該当する項目はありません');
    table.setAttribute('empty-description', 'フィルター条件か検索語を変更してください。');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // 保存した表示は、フィルターと列の後にすぐにあるメニューのボタン; 「表示を保存」は最後に表示されます。
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: 'ビューとして保存…', icon: 'bookmark_add'},
  ];
  views.addEventListener('sf-button-select', (event) => {
    const id = event.detail?.id;
    if (!VIEWS[id]) return;
    view = id;
    views.setAttribute('text', VIEWS[id]);
    show();
  });
  $('#filter').items = [
    {type: 'group', text: 'ステータス', items: [
      {id: 'st-sale', type: 'switch', text: '販売中', value: true},
      {id: 'st-out', type: 'switch', text: '在庫なし', value: false},
      {id: 'st-draft', type: 'switch', text: '下書き', value: false},
    ]},
    {type: 'group', text: '価格', items: [{id: 'price', type: 'range', text: '前', value: 3000, min: 0, max: 5000, step: 100, unit: '円'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: '列', items: [{id: 'columns', type: 'fields', text: '列', sortable: true, pinnable: true, options: [
      {id: 'title', text: '商品名', checked: true, pinned: true},
      {id: 'sku', text: '品番', checked: true},
      {id: 'status', text: 'ステータス', checked: true},
      {id: 'stock', text: '在庫数', checked: true},
      {id: 'price', text: '価格', checked: true},
      {id: 'brand', text: 'メーカー'},
      {id: 'changed', text: '更新日時'},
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
    $('#filter-button').setAttribute('text', state === 'filtered' ? 'フィルター · 2' : 'フィルター');
    if (state === 'ready') show();
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === '販売中');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', '該当する項目はありません');
      table.setAttribute('empty-description', 'フィルター条件か検索語を変更してください。');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', '商品を読み込めませんでした。'); table.setAttribute('data-state', 'error'); }
  });
})();
