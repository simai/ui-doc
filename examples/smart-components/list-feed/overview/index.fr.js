// La page fournit les commentaires et répond aux demandes du fil.
const comments = [
  ['c3', 'anna', 'Anna', 'La maquette du catalogue est prête.'],
  ['c4', 'anna', 'Anna', 'Pouvez-vous regarder les filtres.'],
  ['c5', 'me', 'Vous', 'Je les ai regardés. Je placerais le prix en premier.'],
  ['c6', 'anna', 'Anna', 'Je m’en occupe et je vous envoie la nouvelle version.'],
  ['c7', 'ivan', 'Ivan', 'Je préparerai les libellés des filtres d’ici ce soir.'],
  ['c8', 'me', 'Vous', 'Merci ! Nous pourrons lancer le catalogue demain.'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': 'Vous', own: true, text: 'Anna, où en est le catalogue?'},
  {id: 'c2', author: 'anna', 'author-name': 'Anna', text: 'Je termine et je vous le montre aujourd’hui.'},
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
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': 'Vous', own: true, text: `Commentaire ${next}`}});
    next += 1;
  });
};

initialize();
