// group-by="day" groups by the calendar day of each row's date in the
// reader's time zone; the dates here are counted from now.
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: 'Product return', supporting: 'Assistant: submit a request…', date: hoursAgo(0.5)},
    {id: 't2', text: 'Quarterly plan', supporting: 'You: I will send it tomorrow', date: hoursAgo(26)},
    {id: 't3', text: 'Access to reports', date: hoursAgo(28)},
    {id: 't4', text: 'Plans', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
