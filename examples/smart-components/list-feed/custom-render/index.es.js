// El anfitrión decide cómo se ve una entrada: renderItem devuelve un nodo. Las entradas propias están al final de la línea, el asistente está en un relleno tonal.
const entries = [
  {id: 'a1', author: 'me', own: true, text: '¿Cuántos pedidos llegaron ayer?'},
  {id: 'a2', author: 'assistant', 'author-name': 'Asistente', text: 'Llegaron ayer 42 pedido, en 8 más de ayer.'},
  {id: 'a3', author: 'me', own: true, text: '¿Cuántos de ellos han sido pagados?'},
  {id: 'a4', author: 'assistant', 'author-name': 'Asistente', text: 'Pagados 37, aún 5 esperan pago.'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-render');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.renderItem = (entry, {own}) => {
    const node = document.createElement('article');
    node.setAttribute('aria-label', own ? 'Tú' : entry['author-name']);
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
