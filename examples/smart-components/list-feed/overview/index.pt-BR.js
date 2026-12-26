// Um host que reside nesta página: ele fornece ao feed os comentários, responde à solicitação de histórico anterior e adiciona um comentário próprio.
const comments = [
  ['c3', 'anna', 'Ana', 'Modelo do catálogo pronto.'],
  ['c4', 'anna', 'Ana', 'Por favor, veja a seção de filtros.'],
  ['c5', 'me', 'Você', 'Veio. O filtro por preço é melhor colocado primeiro.'],
  ['c6', 'anna', 'Ana', 'Vou alterar e enviar a nova versão.'],
  ['c7', 'ivan', 'Ivan', 'Os textos para os filtros eu prepararei à tarde.'],
  ['c8', 'me', 'Você', 'Obrigado! Então lançamos amanhã.'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': 'Você', own: true, text: 'Anna, como está o catálogo??'},
  {id: 'c2', author: 'anna', 'author-name': 'Ana', text: 'Encerro, hoje mostrarei.'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-overview');
  const add = document.querySelector('#list-feed-overview-add');
  if (!feed || !add || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.setItems({items: comments, options: {hasMore: true}});
  feed.addEventListener('sf-list-feed-load-more', () => {
    setTimeout(() => feed.prependItems({items: earlier, options: {hasMore: false}}), 600);
  });
  let next = 9;
  add.addEventListener('click', () => {
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': 'Você', own: true, text: `Comentário ${next}`}});
    next += 1;
  });
};

initialize();
