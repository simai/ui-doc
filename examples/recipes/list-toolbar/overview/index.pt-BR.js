(async () => {
  const ROWS = [
    {id: '1', title: 'Pu-erh, 100 g', sku: 'PU-0107', status: 'À venda', stock: '34 un.', price: 'R$ 890,00'},
    {id: '2', title: 'Leite Oolong, 50 g', sku: 'OL-0050', status: 'À venda', stock: '8 un.', price: 'R$ 540,00'},
    {id: '3', title: 'Teapot de argila, 250 ml', sku: 'TP-0250', status: 'Fora de estoque', stock: '0', price: 'R$ 2.400,00'},
    {id: '4', title: 'Chá de Alishan GABA, 50 g', sku: 'GB-0012', status: 'Rascunho', stock: '—', price: 'R$ 1.150,00'},
    {id: '5', title: 'Chá branco Shou Mei, 100 g', sku: 'WH-0100', status: 'À venda', stock: '61 un.', price: 'R$ 720,00'},
  ];
  const COLUMNS = [
    {key: 'title', label: 'Título', list: 'title'},
    {key: 'sku', label: 'SKU', list: 'supporting'},
    {key: 'status', label: 'Status', list: 'fact'},
    {key: 'stock', label: 'Unidade populacional', list: 'fact'},
    {key: 'price', label: 'Preço', list: 'fact'},
  ];
  const VIEWS = {all: 'Todos os produtos', drafts: 'Meus rascunhos', out: 'Fora de estoque'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === 'Projeto') && (view !== 'out' || row.status === 'Fora de estoque'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', 'Nenhum resultado encontrado');
    table.setAttribute('empty-description', 'Remova um filtro ou altere sua pesquisa.');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // Vistas guardadas: coloque o botão do menu logo após filtros e colunas, com o botão Salvar como vista por último.
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: 'Guardar como vista...', icon: 'bookmark_add'},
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
      {id: 'st-sale', type: 'switch', text: 'À venda', value: true},
      {id: 'st-out', type: 'switch', text: 'Fora de estoque', value: false},
      {id: 'st-draft', type: 'switch', text: 'Projeto', value: false},
    ]},
    {type: 'group', text: 'Preço', items: [{id: 'price', type: 'range', text: 'Até', value: 3000, min: 0, max: 5000, step: 100, unit: 'R$'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: 'Colunas', items: [{id: 'columns', type: 'fields', text: 'Colunas', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Título', checked: true, pinned: true},
      {id: 'sku', text: 'SKU', checked: true},
      {id: 'status', text: 'Status', checked: true},
      {id: 'stock', text: 'Unidade populacional', checked: true},
      {id: 'price', text: 'Preço', checked: true},
      {id: 'brand', text: 'Fabricante'},
      {id: 'changed', text: 'Atualizado'},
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
    $('#filter-button').setAttribute('text', state === 'filtered' ? 'Filtrar · 2' : 'Filtrar');
    if (state === 'ready') show();
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === 'À venda');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', 'Nenhum resultado encontrado');
      table.setAttribute('empty-description', 'Remova um filtro ou altere sua pesquisa.');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', 'Não poderia carregar os produtos'); table.setAttribute('data-state', 'error'); }
  });
})();
