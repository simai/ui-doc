// Avec look="panel", le filtre s’applique par bouton et la liste de colonnes immédiatement.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: 'Statut', items: [
      {id: 'sale', type: 'switch', text: 'En vente', value: true},
      {id: 'out', type: 'switch', text: 'En rupture de stock', value: false},
      {id: 'draft', type: 'switch', text: 'Brouillon', value: false},
    ]},
    {type: 'group', text: 'Prix', items: [{id: 'price', type: 'range', text: 'Jusqu’à', value: 3000, min: 0, max: 5000, step: 100, unit: '₽'}]},
  ];
  columns.items = [
    {type: 'group', text: 'Colonnes', items: [{id: 'columns', type: 'fields', text: 'Colonnes', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Nom', checked: true, pinned: true},
      {id: 'sku', text: 'Référence', checked: true},
      {id: 'status', text: 'Statut', checked: true},
      {id: 'stock', text: 'Stock', checked: true},
      {id: 'price', text: 'Prix', checked: true},
      {id: 'brand', text: 'Fabricant'},
      {id: 'changed', text: 'Modification'},
    ]}]},
    {type: 'group', text: 'Ordre', items: [{id: 'sort', type: 'choice', text: 'Trier en premier', value: 'new', options: [{id: 'new', text: 'Nouveautés'}, {id: 'cheap', text: 'Prix bas'}, {id: 'name', text: 'Par nom'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = 'Filtre appliqué.'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = 'Colonnes modifiées.'; });
};

initialize();
