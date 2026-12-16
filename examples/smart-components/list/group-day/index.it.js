// Con group-by="day" le righe sono raggruppate per giorno nel fuso orario del lettore. Le date dell’esempio sono calcolate rispetto a oggi.
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: 'Reso di un articolo', supporting: 'Assistente: compila la richiesta…', date: hoursAgo(0.5)},
    {id: 't2', text: 'Piano trimestrale', supporting: 'Tu: lo invio domani', date: hoursAgo(26)},
    {id: 't3', text: 'Accesso ai resoconti', date: hoursAgo(28)},
    {id: 't4', text: 'Tariffe', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
