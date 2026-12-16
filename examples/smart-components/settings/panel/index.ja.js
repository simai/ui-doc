// look="panel": ボタンによるフィルタと、一括でカラムリストが適用される。
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: 'ステータス', items: [
      {id: 'sale', type: 'switch', text: '販売中', value: true},
      {id: 'out', type: 'switch', text: '在庫なし', value: false},
      {id: 'draft', type: 'switch', text: 'ドラフト', value: false},
    ]},
    {type: 'group', text: '価格', items: [{id: 'price', type: 'range', text: 'まで', value: 3000, min: 0, max: 5000, step: 100, unit: '円'}]},
  ];
  columns.items = [
    {type: 'group', text: 'カラム', items: [{id: 'columns', type: 'fields', text: 'カラム', sortable: true, pinnable: true, options: [
      {id: 'title', text: '名前', checked: true, pinned: true},
      {id: 'sku', text: '商品番号', checked: true},
      {id: 'status', text: 'ステータス', checked: true},
      {id: 'stock', text: '残高', checked: true},
      {id: 'price', text: '価格', checked: true},
      {id: 'brand', text: 'メーカー'},
      {id: 'changed', text: '変更されました'},
    ]}]},
    {type: 'group', text: '順序', items: [{id: 'sort', type: 'choice', text: 'まず', value: 'new', options: [{id: 'new', text: '新規'}, {id: 'cheap', text: '安価です'}, {id: 'name', text: '名称により'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = 'フィルターが適用されました。'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = 'カラムが変更されました。'; });
};

initialize();
