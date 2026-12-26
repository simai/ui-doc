(async () => {
  const ROWS = [
    {id: '1', title: 'Té pu-erh «Árbol antiguo», 100 g', sku: 'PU-0107', status: 'En venta', stock: '34 uds.', price: '8,90 €'},
    {id: '2', title: 'Té oolong «Leche», 50 g', sku: 'OL-0050', status: 'En venta', stock: '8 uds.', price: '5,40 €'},
    {id: '3', title: 'Tetera de barro, 250 ml', sku: 'TP-0250', status: 'Sin existencias', stock: '0', price: '24,00 €'},
    {id: '4', title: 'GABA «Alishan», 50 g', sku: 'GB-0012', status: 'Borrador', stock: '—', price: '11,50 €'},
    {id: '5', title: 'Té blanco «Shou Mei», 100 g', sku: 'WH-0100', status: 'En venta', stock: '61 uds.', price: '7,20 €'},
  ];
  const COLUMNS = [
    {key: 'title', label: 'Nombre', list: 'title'},
    {key: 'sku', label: 'Referencia', list: 'supporting'},
    {key: 'status', label: 'Estado', list: 'fact'},
    {key: 'stock', label: 'Existencias', list: 'fact'},
    {key: 'price', label: 'Precio', list: 'fact'},
  ];
  const VIEWS = {all: 'Todos los productos', drafts: 'Mis borradores', out: 'Sin existencias'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === 'Borrador') && (view !== 'out' || row.status === 'Sin existencias'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', 'Sin resultados');
    table.setAttribute('empty-description', 'Quita un filtro o cambia la búsqueda.');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // Vistas guardadas: botón con menú después del filtro y las columnas. Coloca «Guardar como vista» al final.
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: 'Guardar como vista…', icon: 'bookmark_add'},
  ];
  views.addEventListener('sf-button-select', (event) => {
    const id = event.detail?.id;
    if (!VIEWS[id]) return;
    view = id;
    views.setAttribute('text', VIEWS[id]);
    show();
  });
  $('#filter').items = [
    {type: 'group', text: 'Estado', items: [
      {id: 'st-sale', type: 'switch', text: 'En venta', value: true},
      {id: 'st-out', type: 'switch', text: 'Sin existencias', value: false},
      {id: 'st-draft', type: 'switch', text: 'Borrador', value: false},
    ]},
    {type: 'group', text: 'Precio', items: [{id: 'price', type: 'range', text: 'Hasta', value: 30, min: 0, max: 50, step: 1, unit: '€'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: 'Columnas', items: [{id: 'columns', type: 'fields', text: 'Columnas', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Nombre', checked: true, pinned: true},
      {id: 'sku', text: 'Referencia', checked: true},
      {id: 'status', text: 'Estado', checked: true},
      {id: 'stock', text: 'Existencias', checked: true},
      {id: 'price', text: 'Precio', checked: true},
      {id: 'brand', text: 'Fabricante'},
      {id: 'changed', text: 'Modificado'},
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
    $('#filter-button').setAttribute('text', state === 'filtered' ? 'Filtro · 2' : 'Filtro');
    if (state === 'ready') show();
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === 'En venta');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', 'Sin resultados');
      table.setAttribute('empty-description', 'Quita un filtro o cambia la búsqueda.');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', 'No se han podido cargar los productos'); table.setAttribute('data-state', 'error'); }
  });
})();
