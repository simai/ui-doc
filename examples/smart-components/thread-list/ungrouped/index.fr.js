// La page fournit les conversations et répond aux actions de l’utilisateur. La liste ne charge rien par elle-même.
const day = 24 * 60 * 60 * 1000;
const now = Date.now();
const threads = [
  {id: 't1', title: 'Plan de lancement du catalogue', updated_at: new Date(now - 20 * 60 * 1000).toISOString(), caption: 'Anne : maquette validée', unread: 2},
  {id: 't2', title: 'Questions sur les paiements', updated_at: new Date(now - 3 * 60 * 60 * 1000).toISOString(), caption: 'Assistant : facture envoyée'},
  {id: 't3', title: 'Rapport de septembre', updated_at: new Date(now - day - 60 * 60 * 1000).toISOString()},
  {id: 't4', title: 'Migration du site', updated_at: new Date(now - 5 * day).toISOString(), caption: 'Olivier: DNS mis à jour'},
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
