// renderItem renvoie le nœud de chaque entrée. Les messages de l’utilisateur s’alignent en fin de ligne ; ceux de l’assistant ont un fond teinté.
const entries = [
  {id: 'a1', author: 'me', own: true, text: 'Combien de commandes avons-nous reçues hier?'},
  {id: 'a2', author: 'assistant', 'author-name': 'Assistant', text: 'Hier, nous avons reçu 42 commandes, soit 8 de plus qu’avant-hier.'},
  {id: 'a3', author: 'me', own: true, text: 'Et combien ont déjà été payées?'},
  {id: 'a4', author: 'assistant', 'author-name': 'Assistant', text: 'Commandes payées : 37, et 5 en attente de paiement.'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-render');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.renderItem = (entry, {own}) => {
    const node = document.createElement('article');
    node.setAttribute('aria-label', own ? 'Vous' : entry['author-name']);
    node.className = own
      ? 'p-1/2 radius-2 bg-primary-container color-on-primary-container'
      : 'p-1/2 radius-2 bg-surface-container';
    node.style.maxWidth = '80%';
    node.style.marginInlineStart = own ? 'auto' : '0';
    node.textContent = entry.text;
    return node;
  };
  feed.setItems({items: entries, options: {hasMore: false}});
};

initialize();
