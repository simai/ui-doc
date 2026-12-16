// La pagina fornisce i commenti, risponde alla richiesta di cronologia e aggiunge un nuovo commento.
const comments = [
  ['c3', 'anna', 'Anna', 'Il layout del catalogo è pronto.'],
  ['c4', 'anna', 'Anna', 'Puoi controllare la sezione dei filtri?'],
  ['c5', 'me', 'Tu', 'Ho controllato. Metterei per primo il filtro per prezzo.'],
  ['c6', 'anna', 'Anna', 'Lo sposto e ti invio la nuova versione.'],
  ['c7', 'ivan', 'Luca', 'Preparerò i testi dei filtri entro questa sera.'],
  ['c8', 'me', 'Tu', 'Grazie! Allora domani possiamo pubblicare.'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': 'Tu', own: true, text: 'Anna, a che punto è il catalogo?'},
  {id: 'c2', author: 'anna', 'author-name': 'Anna', text: 'Sto finendo, te lo mostro oggi.'},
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
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': 'Tu', own: true, text: `Commento ${next}`}});
    next += 1;
  });
};

initialize();
