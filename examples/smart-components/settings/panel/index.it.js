// Con look="panel" un pulsante applica il filtro, mentre le modifiche all’elenco delle colonne hanno effetto immediato.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: 'Stato', items: [
      {id: 'sale', type: 'switch', text: 'In vendita', value: true},
      {id: 'out', type: 'switch', text: 'Esaurito', value: false},
      {id: 'draft', type: 'switch', text: 'Bozza', value: false},
    ]},
    {type: 'group', text: 'Prezzo', items: [{id: 'price', type: 'range', text: 'Fino a', value: 3000, min: 0, max: 5000, step: 100, unit: '₽'}]},
  ];
  columns.items = [
    {type: 'group', text: 'Colonne', items: [{id: 'columns', type: 'fields', text: 'Colonne', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'Nome', checked: true, pinned: true},
      {id: 'sku', text: 'Codice articolo', checked: true},
      {id: 'status', text: 'Stato', checked: true},
      {id: 'stock', text: 'Disponibilità residua', checked: true},
      {id: 'price', text: 'Prezzo', checked: true},
      {id: 'brand', text: 'Produttore'},
      {id: 'changed', text: 'Modificato'},
    ]}]},
    {type: 'group', text: 'Ordine', items: [{id: 'sort', type: 'choice', text: 'Prima.', value: 'new', options: [{id: 'new', text: 'Nuovi'}, {id: 'cheap', text: 'Prezzo crescente'}, {id: 'name', text: 'Per nome'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = 'Filtrazione applicata.'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = 'Colonne modificate.'; });
};

initialize();
