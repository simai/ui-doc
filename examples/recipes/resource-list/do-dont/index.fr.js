// Les deux listes présentent les trois mêmes sites. La première signale uniquement le site en difficulté. La seconde ajoute un badge à chaque ligne.
const rows = [
  {id: 'a', text: 'Boutique', supporting: 'vent-du-nord.example', icon: 'storefront'},
  {id: 'b', text: 'Blog', supporting: 'carnet-de-voyage.example', icon: 'article', badge: {text: 'Certificat', tone: 'warning'}},
  {id: 'c', text: 'Site vitrine', supporting: 'simai.example', icon: 'language'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const good = document.querySelector('#rows-do');
  const bad = document.querySelector('#rows-dont');
  if (!good || good.dataset.exampleReady === 'true') return;
  good.dataset.exampleReady = 'true';
  good.setItems({items: rows, options: {hasMore: false}});
  bad.setItems({items: rows.map((row) => ({...row, badge: row.badge ?? {text: 'En ligne', tone: 'success'}})), options: {hasMore: false}});
};

initialize();
