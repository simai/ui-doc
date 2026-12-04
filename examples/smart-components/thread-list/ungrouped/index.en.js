// A host that lives on this page: it hands the list its conversations and
// answers what the person does. The list loads nothing by itself.
const day = 24 * 60 * 60 * 1000;
const now = Date.now();
const threads = [
  {id: 't1', title: 'Catalog launch plan', updated_at: new Date(now - 20 * 60 * 1000).toISOString(), caption: 'Anna: I approved the design', unread: 2},
  {id: 't2', title: 'Payment questions', updated_at: new Date(now - 3 * 60 * 60 * 1000).toISOString(), caption: 'Assistant: invoice sent'},
  {id: 't3', title: 'September report', updated_at: new Date(now - day - 60 * 60 * 1000).toISOString()},
  {id: 't4', title: 'Website migration', updated_at: new Date(now - 5 * day).toISOString(), caption: 'Oleg: DNS updated'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-ungrouped');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setThreads(threads, {hasMore: false});
  list.addEventListener('sf-chat-threads-open', (event) => { list.selected = event.detail.id; });
  list.addEventListener('sf-chat-threads-archive', (event) => { list.removeThread(event.detail.id); });
};

initialize();
