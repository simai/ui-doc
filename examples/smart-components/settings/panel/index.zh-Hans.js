// look="panel"：筛选需点击按钮应用，列设置则立即生效。
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: '状态', items: [
      {id: 'sale', type: 'switch', text: '销售中', value: true},
      {id: 'out', type: 'switch', text: '缺货', value: false},
      {id: 'draft', type: 'switch', text: '草稿', value: false},
    ]},
    {type: 'group', text: '价格', items: [{id: 'price', type: 'range', text: '上限', value: 3000, min: 0, max: 5000, step: 100, unit: '元'}]},
  ];
  columns.items = [
    {type: 'group', text: '列', items: [{id: 'columns', type: 'fields', text: '列', sortable: true, pinnable: true, options: [
      {id: 'title', text: '名称', checked: true, pinned: true},
      {id: 'sku', text: '货号', checked: true},
      {id: 'status', text: '状态', checked: true},
      {id: 'stock', text: '库存', checked: true},
      {id: 'price', text: '价格', checked: true},
      {id: 'brand', text: '制造商'},
      {id: 'changed', text: '修改时间'},
    ]}]},
    {type: 'group', text: '顺序', items: [{id: 'sort', type: 'choice', text: '优先显示', value: 'new', options: [{id: 'new', text: '新订单'}, {id: 'cheap', text: '价格最低'}, {id: 'name', text: '按名称'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = '已应用筛选。'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = '列设置已更改。'; });
};

initialize();
