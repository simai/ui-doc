// group-by="day" utilise le jour civil de chaque entrée dans le fuseau du lecteur. Ici, les dates sont calculées à partir de l’instant présent.
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: 'Retour d’un article', supporting: 'Assistant : remplissez la demande…', date: hoursAgo(0.5)},
    {id: 't2', text: 'Plan du trimestre', supporting: 'Vous : je vous l’enverrai demain', date: hoursAgo(26)},
    {id: 't3', text: 'Accès aux rapports', date: hoursAgo(28)},
    {id: 't4', text: 'Tarifs', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
