// Un anfitrión que vive en esta página: entrega el feed los comentarios, responde a la solicitud de la historia anterior y añade un comentario propio.
const comments = [
  ['c3', 'anna', 'Ana', 'Maquetado del catálogo listo.'],
  ['c4', 'anna', 'Ana', 'Por favor, revise la sección de filtros.'],
  ['c5', 'me', 'Tú', 'Lo revisé. Mejor colocar el filtro por precio primero.'],
  ['c6', 'anna', 'Ana', 'Lo reconfiguraré y enviaré la nueva versión.'],
  ['c7', 'ivan', 'Ivan', 'Textos para los filtros los prepararé hacia la tarde.'],
  ['c8', 'me', 'Tú', 'Gracias! Entonces mañana lo lanzamos.'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': 'Tú', own: true, text: 'Anna, ¿cómo va el catálogo?'},
  {id: 'c2', author: 'anna', 'author-name': 'Ana', text: 'Finalizo, hoy mostraré.'},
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
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': 'Tú', own: true, text: `Comentario ${next}`}});
    next += 1;
  });
};

initialize();
