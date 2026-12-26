(async () => {
  const ROWS = [
    {id: '1', title: 'Old Tree Pu-erh, 100 g', sku: 'PU-0107', status: 'On sale', stock: '34 pcs.', price: '890 RUB'},
    {id: '2', title: 'Milk Oolong, 50 g', sku: 'OL-0050', status: 'On sale', stock: '8 pcs.', price: '540 RUB'},
    {id: '3', title: 'Clay teapot, 250 ml', sku: 'TP-0250', status: 'Out of stock', stock: '0', price: '2,400 RUB'},
    {id: '4', title: 'Alishan GABA tea, 50 g', sku: 'GB-0012', status: 'Draft', stock: '—', price: '1,150 RUB'},
    {id: '5', title: 'Shou Mei white tea, 100 g', sku: 'WH-0100', status: 'On sale', stock: '61 pcs.', price: '720 RUB'},
  ];
  const COLUMNS = [
    {key: 'title', label: 'Title', list: 'title'},
    {key: 'sku', label: 'SKU', list: 'supporting'},
    {key: 'status', label: 'Status', list: 'fact'},
    {key: 'stock', label: 'Stock', list: 'fact'},
    {key: 'price', label: 'Price', list: 'fact'},
  ];
  const VIEWS = {all: 'All products', drafts: 'My drafts', out: 'Out of stock'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === 'Draft') && (view !== 'out' || row.status === 'Out of stock'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', 'No results found');
    table.setAttribute('empty-description', 'Remove a filter or change your search.');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // Saved views: put the menu button just after filters and columns, with Save as view last.
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: 'Save as view…', icon: 'bookmark_add'},
  ];
  views.addEventListener('sf-button-select', (event) => {
    const id = event.detail?.id;
    if (!VIEWS[id]) return;
    view = id;
    views.setAttribute('text', VIEWS[id]);
    show();
  });
  $('#filter').items = [
    {type: 'group', text: 'Status', items: [
      {id: 'st-sale', type: 'switch', text: 'On sale', value: true},
      {id: 'st-out', type: 'switch', text: 'Out of stock', value: false},
      {id: 'st-draft', type: 'switch', text: 'Draft', value: false},
    ]},
    {type: 'group', text: 'Price', items: [{id: 'price', type: 'range', text: 'Up to', value: 3000, min: 0, max: 5000, step: 100, unit: '₽'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: 'Columns', items: [{id: 'columns', type: 'fields', text: 'Columns', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Title', checked: true, pinned: true},
      {id: 'sku', text: 'SKU', checked: true},
      {id: 'status', text: 'Status', checked: true},
      {id: 'stock', text: 'Stock', checked: true},
      {id: 'price', text: 'Price', checked: true},
      {id: 'brand', text: 'Manufacturer'},
      {id: 'changed', text: 'Updated'},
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
    $('#filter-button').setAttribute('text', state === 'filtered' ? 'Filter · 2' : 'Filter');
    if (state === 'ready') show();
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === 'On sale');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', 'No results found');
      table.setAttribute('empty-description', 'Remove a filter or change your search.');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', 'Couldn’t load the products'); table.setAttribute('data-state', 'error'); }
  });
})();
