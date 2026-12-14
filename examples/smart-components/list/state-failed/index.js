// The first page did not load: loadFailed() shows the failure in place of the
// empty state. «Повторить» sends sf-list-retry and the list shows its loading
// look; this host answers the second read with rows. no-access has no retry.
const letters = [
  {id: 'm1', text: 'Счёт за декабрь', supporting: 'Бухгалтерия'},
  {id: 'm2', text: 'План встречи', supporting: 'Анна'},
  {id: 'm3', text: 'Новый договор', supporting: 'Юристы'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const failed = document.querySelector('#list-failed');
  const denied = document.querySelector('#list-no-access');
  if (!failed || !denied || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  failed.loadFailed({kind: 'error'});
  denied.loadFailed({kind: 'no-access'});
  failed.addEventListener('sf-list-retry', () => {
    setTimeout(() => failed.setItems({items: letters, options: {hasMore: false}}), 800);
  });
};

initialize();
