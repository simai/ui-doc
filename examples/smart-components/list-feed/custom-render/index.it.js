// La pagina definisce l’aspetto delle voci restituendo un nodo da renderItem. Le proprie risposte sono allineate alla fine della riga, quelle dell’assistente hanno uno sfondo tenue.
const entries = [
  {id: 'a1', author: 'me', own: true, text: 'Quanti ordini sono arrivati ieri?'},
  {id: 'a2', author: 'assistant', 'author-name': 'Assistente', text: 'Ieri sono arrivati 42 ordini, 8 in più rispetto al giorno precedente.'},
  {id: 'a3', author: 'me', own: true, text: 'Quanti sono già stati pagati?'},
  {id: 'a4', author: 'assistant', 'author-name': 'Assistente', text: '37 sono stati pagati e 5 sono in attesa di pagamento.'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-render');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.renderItem = (entry, {own}) => {
    const node = document.createElement('article');
    node.setAttribute('aria-label', own ? 'Tu' : entry['author-name']);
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
