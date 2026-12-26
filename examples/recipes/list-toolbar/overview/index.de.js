(async () => {
  const ROWS = [
    {id: '1', title: 'Pu-Erh „Alter Baum“, 100 g', sku: 'PU-0107', status: 'Im Verkauf', stock: '34 Stk.', price: '8,90 €'},
    {id: '2', title: 'Milch-Oolong, 50 g', sku: 'OL-0050', status: 'Im Verkauf', stock: '8 Stk.', price: '5,40 €'},
    {id: '3', title: 'Ton-Teekanne, 250 ml', sku: 'TP-0250', status: 'Nicht vorrätig', stock: '0', price: '24,00 €'},
    {id: '4', title: 'GABA-Oolong „Alishan“, 50 g', sku: 'GB-0012', status: 'Entwurf', stock: '—', price: '11,50 €'},
    {id: '5', title: 'Weißer Tee „Shou Mei“, 100 g', sku: 'WH-0100', status: 'Im Verkauf', stock: '61 Stk.', price: '7,20 €'},
  ];
  const COLUMNS = [
    {key: 'title', label: 'Name', list: 'title'},
    {key: 'sku', label: 'Artikelnummer', list: 'supporting'},
    {key: 'status', label: 'Status', list: 'fact'},
    {key: 'stock', label: 'Bestand', list: 'fact'},
    {key: 'price', label: 'Preis', list: 'fact'},
  ];
  const VIEWS = {all: 'Alle Produkte', drafts: 'Meine Entwürfe', out: 'Nicht vorrätig'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === 'Entwurf') && (view !== 'out' || row.status === 'Nicht vorrätig'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', 'Keine Treffer');
    table.setAttribute('empty-description', 'Entfernen Sie ein Filterkriterium oder ändern Sie den Suchbegriff.');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // Die Menüschaltfläche für Ansichten steht nach Filter und Spalten. Die Aktion „Als Ansicht speichern“ steht am Ende des Menüs.
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: 'Als Ansicht speichern …', icon: 'bookmark_add'},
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
      {id: 'st-sale', type: 'switch', text: 'Im Verkauf', value: true},
      {id: 'st-out', type: 'switch', text: 'Nicht vorrätig', value: false},
      {id: 'st-draft', type: 'switch', text: 'Entwurf', value: false},
    ]},
    {type: 'group', text: 'Preis', items: [{id: 'price', type: 'range', text: 'Bis', value: 30, min: 0, max: 50, step: 1, unit: '€'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: 'Spalten', items: [{id: 'columns', type: 'fields', text: 'Spalten', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Name', checked: true, pinned: true},
      {id: 'sku', text: 'Artikelnummer', checked: true},
      {id: 'status', text: 'Status', checked: true},
      {id: 'stock', text: 'Bestand', checked: true},
      {id: 'price', text: 'Preis', checked: true},
      {id: 'brand', text: 'Hersteller'},
      {id: 'changed', text: 'Geändert'},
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
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === 'Im Verkauf');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', 'Keine Treffer');
      table.setAttribute('empty-description', 'Entfernen Sie ein Filterkriterium oder ändern Sie den Suchbegriff.');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', 'Produkte konnten nicht geladen werden'); table.setAttribute('data-state', 'error'); }
  });
})();
