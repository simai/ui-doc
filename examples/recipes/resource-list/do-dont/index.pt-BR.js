// duas listas com os mesmos três sites: o primeiro marca apenas o site com um
// O segundo problema, o segundo coloca um crachá de status em cada fileira.
const rows = [
  {id: 'a', text: 'Loja', supporting: 'north-wind.example', icon: 'storefront'},
  {id: 'b', text: 'Blog', supporting: 'travel-notes.example', icon: 'article', badge: {text: 'Certificado', tone: 'warning'}},
  {id: 'c', text: 'site de negócios', supporting: 'simai.example', icon: 'language'},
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
