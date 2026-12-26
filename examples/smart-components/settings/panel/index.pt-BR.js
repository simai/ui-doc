// look="panel": um filtro aplicado por um botão e uma lista de colunas aplicada ao mesmo tempo.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: 'Status', items: [
      {id: 'sale', type: 'switch', text: 'À venda', value: true},
      {id: 'out', type: 'switch', text: 'Sem estoque', value: false},
      {id: 'draft', type: 'switch', text: 'Rascunho', value: false},
    ]},
    {type: 'group', text: 'Preço', items: [{id: 'price', type: 'range', text: 'Até', value: 3000, min: 0, max: 5000, step: 100, unit: 'R$'}]},
  ];
  columns.items = [
    {type: 'group', text: 'Colunas', items: [{id: 'columns', type: 'fields', text: 'Colunas', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Nome', checked: true, pinned: true},
      {id: 'sku', text: 'Código', checked: true},
      {id: 'status', text: 'Status', checked: true},
      {id: 'stock', text: 'Restante', checked: true},
      {id: 'price', text: 'Preço', checked: true},
      {id: 'brand', text: 'Fabricante'},
      {id: 'changed', text: 'Alterado'},
    ]}]},
    {type: 'group', text: 'Ordem', items: [{id: 'sort', type: 'choice', text: 'Primeiro', value: 'new', options: [{id: 'new', text: 'Novos'}, {id: 'cheap', text: 'Barato'}, {id: 'name', text: 'Por nome'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = 'Filtro aplicado.'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = 'Fones alterados.'; });
};

initialize();
