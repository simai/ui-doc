// A host that lives on this page: it hands the feed the comments, answers
// the request for earlier history and adds a comment of its own.
const comments = [
  ['c3', 'anna', 'Anna', 'The catalog mockup is ready.'],
  ['c4', 'anna', 'Anna', 'Please take a look at the filters section.'],
  ['c5', 'me', 'You', 'I checked it. The price filter should go first.'],
  ['c6', 'anna', 'Anna', 'I will move it and send a new version.'],
  ['c7', 'ivan', 'Ivan', 'I will have the filter copy ready this evening.'],
  ['c8', 'me', 'You', 'Thanks! We can launch tomorrow.'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': 'You', own: true, text: 'Anna, how is the catalog coming along?'},
  {id: 'c2', author: 'anna', 'author-name': 'Anna', text: 'I am finishing up and will show you today.'},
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
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': 'You', own: true, text: `Comment ${next}`}});
    next += 1;
  });
};

initialize();
