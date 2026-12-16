(async () => {
  const ROWS = [
    {id: '1', title: 'Tè Pu-erh da alberi antichi, 100 g', sku: 'PU-0107', status: 'In vendita', stock: '34 pz.', price: '890,00 €'},
    {id: '2', title: 'Tè oolong al latte, 50 g', sku: 'OL-0050', status: 'In vendita', stock: '8 pz.', price: '540,00 €'},
    {id: '3', title: 'Teiera in argilla, 250 ml', sku: 'TP-0250', status: 'Non disponibile', stock: '0', price: '2.400,00 €'},
    {id: '4', title: 'Alishan GABA tè, 50 g', sku: 'GB-0012', status: 'Progetto', stock: '—', price: '1.150,00 €'},
    {id: '5', title: 'Tè bianco Shou Mei, 100 g', sku: 'WH-0100', status: 'In vendita', stock: '61 pz.', price: '720,00 €'},
  ];
  const COLUMNS = [
    {key: 'title', label: 'Titolo', list: 'title'},
    {key: 'sku', label: 'Codice', list: 'supporting'},
    {key: 'status', label: 'Stato', list: 'fact'},
    {key: 'stock', label: 'Scorte', list: 'fact'},
    {key: 'price', label: 'Prezzo', list: 'fact'},
  ];
  const VIEWS = {all: 'Tutti i prodotti', drafts: 'Le mie bozze', out: 'Non disponibile'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === 'Progetto') && (view !== 'out' || row.status === 'Non disponibile'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', 'Nessun risultato trovato');
    table.setAttribute('empty-description', 'Rimuovi un filtro o modifica la ricerca.');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // Inserisci il menu delle viste salvate subito dopo i filtri e le colonne. Metti «Salva come vista»
  // in fondo.
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: 'Salva come vista...', icon: 'bookmark_add'},
  ];
  views.addEventListener('sf-button-select', (event) => {
    const id = event.detail?.id;
    if (!VIEWS[id]) return;
    view = id;
    views.setAttribute('text', VIEWS[id]);
    show();
  });
  $('#filter').items = [
    {type: 'group', text: 'Stato', items: [
      {id: 'st-sale', type: 'switch', text: 'In vendita', value: true},
      {id: 'st-out', type: 'switch', text: 'Non disponibile', value: false},
      {id: 'st-draft', type: 'switch', text: 'Progetto', value: false},
    ]},
    {type: 'group', text: 'Prezzo', items: [{id: 'price', type: 'range', text: 'Fino a', value: 3000, min: 0, max: 5000, step: 100, unit: '€'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: 'Colonne', items: [{id: 'columns', type: 'fields', text: 'Colonne', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Titolo', checked: true, pinned: true},
      {id: 'sku', text: 'Codice', checked: true},
      {id: 'status', text: 'Stato', checked: true},
      {id: 'stock', text: 'Scorte', checked: true},
      {id: 'price', text: 'Prezzo', checked: true},
      {id: 'brand', text: 'Produttore'},
      {id: 'changed', text: 'Aggiornato'},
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
    $('#filter-button').setAttribute('text', state === 'filtered' ? 'Filtra · 2' : 'Filtra');
    if (state === 'ready') show();
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === 'In vendita');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', 'Nessun risultato trovato');
      table.setAttribute('empty-description', 'Rimuovi un filtro o modifica la ricerca.');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', 'Impossibile caricare i prodotti'); table.setAttribute('data-state', 'error'); }
  });
})();
