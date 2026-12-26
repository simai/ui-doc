// Der Filter übernimmt die Auswahl per Schaltfläche, die Spaltenliste sofort.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: 'Status', items: [
      {id: 'sale', type: 'switch', text: 'Verkaufsbereit', value: true},
      {id: 'out', type: 'switch', text: 'Nicht vorrätig', value: false},
      {id: 'draft', type: 'switch', text: 'Entwurf', value: false},
    ]},
    {type: 'group', text: 'Preis', items: [{id: 'price', type: 'range', text: 'Bis', value: 3000, min: 0, max: 5000, step: 100, unit: '₽'}]},
  ];
  columns.items = [
    {type: 'group', text: 'Spalten', items: [{id: 'columns', type: 'fields', text: 'Spalten', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Titel', checked: true, pinned: true},
      {id: 'sku', text: 'SKU', checked: true},
      {id: 'status', text: 'Status', checked: true},
      {id: 'stock', text: 'Bestand', checked: true},
      {id: 'price', text: 'Preis', checked: true},
      {id: 'brand', text: 'Hersteller'},
      {id: 'changed', text: 'Geändert'},
    ]}]},
    {type: 'group', text: 'Bestellung', items: [{id: 'sort', type: 'choice', text: 'Zuerst anzeigen', value: 'new', options: [{id: 'new', text: 'Neu'}, {id: 'cheap', text: 'Niedrigster Preis'}, {id: 'name', text: 'Nach Namen'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = 'Filter angewendet.'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = 'Spalten aktualisiert.'; });
};

initialize();
