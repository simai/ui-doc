// look="panel": a filter applied by a button and a column list applied at once.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: 'Status', items: [
      {id: 'sale', type: 'switch', text: 'Available for sale', value: true},
      {id: 'out', type: 'switch', text: 'Out of stock', value: false},
      {id: 'draft', type: 'switch', text: 'Draft', value: false},
    ]},
    {type: 'group', text: 'Price', items: [{id: 'price', type: 'range', text: 'Up to', value: 3000, min: 0, max: 5000, step: 100, unit: '₽'}]},
  ];
  columns.items = [
    {type: 'group', text: 'Columns', items: [{id: 'columns', type: 'fields', text: 'Columns', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Title', checked: true, pinned: true},
      {id: 'sku', text: 'SKU', checked: true},
      {id: 'status', text: 'Status', checked: true},
      {id: 'stock', text: 'Stock', checked: true},
      {id: 'price', text: 'Price', checked: true},
      {id: 'brand', text: 'Manufacturer'},
      {id: 'changed', text: 'Modified'},
    ]}]},
    {type: 'group', text: 'Order', items: [{id: 'sort', type: 'choice', text: 'Show first', value: 'new', options: [{id: 'new', text: 'New'}, {id: 'cheap', text: 'Lowest price'}, {id: 'name', text: 'By name'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = 'Filter applied.'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = 'Columns updated.'; });
};

initialize();
