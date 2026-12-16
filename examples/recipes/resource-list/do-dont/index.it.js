// I due elenchi contengono gli stessi tre siti. Il primo segnala solo quello con un problema, il
// secondo assegna un badge di stato a tutte le righe.
const rows = [
  {id: 'a', text: 'Negozio', supporting: 'north-wind.example', icon: 'storefront'},
  {id: 'b', text: 'Blog', supporting: 'travel-notes.example', icon: 'article', badge: {text: 'Certificato', tone: 'warning'}},
  {id: 'c', text: 'Sito aziendale', supporting: 'simai.example', icon: 'language'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const good = document.querySelector('#rows-do');
  const bad = document.querySelector('#rows-dont');
  if (!good || good.dataset.exampleReady === 'true') return;
  good.dataset.exampleReady = 'true';
  good.setItems({items: rows, options: {hasMore: false}});
  bad.setItems({items: rows.map((row) => ({...row, badge: row.badge ?? {text: 'Online', tone: 'success'}})), options: {hasMore: false}});
};

initialize();
