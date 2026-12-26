(async () => {
  const ROWS = [
    {id: '1', title: 'Thé pu-erh « Vieil Arbre », 100 g', sku: 'PU-0107', status: 'En vente', stock: '34 unités.', price: '890 €'},
    {id: '2', title: 'Thé oolong « Lacté », 50 g', sku: 'OL-0050', status: 'En vente', stock: '8 unités.', price: '540 €'},
    {id: '3', title: 'Théière en terre cuite, 250 ml', sku: 'TP-0250', status: 'En rupture de stock', stock: '0', price: '2 400 €'},
    {id: '4', title: 'Thé Gaba « Alishan », 50 g', sku: 'GB-0012', status: 'Brouillon', stock: '—', price: '1 150 €'},
    {id: '5', title: 'Thé blanc « Shou Mei », 100 g', sku: 'WH-0100', status: 'En vente', stock: '61 unités.', price: '720 €'},
  ];
  const COLUMNS = [
    {key: 'title', label: 'Nom', list: 'title'},
    {key: 'sku', label: 'Référence', list: 'supporting'},
    {key: 'status', label: 'État', list: 'fact'},
    {key: 'stock', label: 'Stock', list: 'fact'},
    {key: 'price', label: 'Prix', list: 'fact'},
  ];
  const VIEWS = {all: 'Tous les produits', drafts: 'Mes brouillons.', out: 'En rupture de stock'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === 'Brouillon') && (view !== 'out' || row.status === 'En rupture de stock'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', 'Aucun résultat trouvé');
    table.setAttribute('empty-description', 'Supprimer un filtre ou modifier votre recherche.');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // Vues sauvegardées : mettez le bouton de menu juste après les filtres et les colonnes, avec Enregistrer comme vue dernière.
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: 'Enregistrer comme sauvegarde…', icon: 'bookmark_add'},
  ];
  views.addEventListener('sf-button-select', (event) => {
    const id = event.detail?.id;
    if (!VIEWS[id]) return;
    view = id;
    views.setAttribute('text', VIEWS[id]);
    show();
  });
  $('#filter').items = [
    {type: 'group', text: 'État', items: [
      {id: 'st-sale', type: 'switch', text: 'En vente', value: true},
      {id: 'st-out', type: 'switch', text: 'En rupture de stock', value: false},
      {id: 'st-draft', type: 'switch', text: 'Brouillon', value: false},
    ]},
    {type: 'group', text: 'Prix', items: [{id: 'price', type: 'range', text: 'Avant', value: 3000, min: 0, max: 5000, step: 100, unit: '€'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: 'Colonnes', items: [{id: 'columns', type: 'fields', text: 'Colonnes', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Nom', checked: true, pinned: true},
      {id: 'sku', text: 'Référence', checked: true},
      {id: 'status', text: 'État', checked: true},
      {id: 'stock', text: 'Stock', checked: true},
      {id: 'price', text: 'Prix', checked: true},
      {id: 'brand', text: 'Fabricant'},
      {id: 'changed', text: 'Modification'},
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
    $('#filter-button').setAttribute('text', state === 'filtered' ? 'Filtre · 2' : 'Filtre');
    if (state === 'ready') show();
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === 'En vente');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', 'Aucun résultat trouvé');
      table.setAttribute('empty-description', 'Supprimer un filtre ou modifier votre recherche.');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', 'Impossible de charger les produits'); table.setAttribute('data-state', 'error'); }
  });
})();
