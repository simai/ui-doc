// O host decide como uma entrada é exibida: renderItem retorna um nó. As entradas próprias estão no final da fila, as do assistente em uma preenchimento tonal.
const entries = [
  {id: 'a1', author: 'me', own: true, text: 'Quantos pedidos chegaram ontem??'},
  {id: 'a2', author: 'assistant', 'author-name': 'Assistente', text: 'Agoa chegou 42 pedido, em 8 mais do que há dois dias.'},
  {id: 'a3', author: 'me', own: true, text: 'E quantos deles foram pagos??'},
  {id: 'a4', author: 'assistant', 'author-name': 'Assistente', text: 'Pagos 37, ainda 5 Aguardam pagamento.'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-render');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.renderItem = (entry, {own}) => {
    const node = document.createElement('article');
    node.setAttribute('aria-label', own ? 'Você' : entry['author-name']);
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
