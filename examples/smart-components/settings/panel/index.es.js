// look="panel": un filtro aplicado por un botón y una lista de columnas aplicadas a la vez.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: 'Estado', items: [
      {id: 'sale', type: 'switch', text: 'En venta', value: true},
      {id: 'out', type: 'switch', text: 'Sin stock', value: false},
      {id: 'draft', type: 'switch', text: 'Borrador', value: false},
    ]},
    {type: 'group', text: 'Precio', items: [{id: 'price', type: 'range', text: 'Hasta', value: 3000, min: 0, max: 5000, step: 100, unit: 'RUB'}]},
  ];
  columns.items = [
    {type: 'group', text: 'Columnas', items: [{id: 'columns', type: 'fields', text: 'Columnas', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Nombre', checked: true, pinned: true},
      {id: 'sku', text: 'Referencia del producto', checked: true},
      {id: 'status', text: 'Estado', checked: true},
      {id: 'stock', text: 'Restante', checked: true},
      {id: 'price', text: 'Precio', checked: true},
      {id: 'brand', text: 'Fabricante'},
      {id: 'changed', text: 'Modificado'},
    ]}]},
    {type: 'group', text: 'Orden', items: [{id: 'sort', type: 'choice', text: 'Primero', value: 'new', options: [{id: 'new', text: 'Nuevos'}, {id: 'cheap', text: 'Barato'}, {id: 'name', text: 'Por nombre'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = 'Filtro aplicado.'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = 'Altavoces modificados.'; });
};

initialize();
