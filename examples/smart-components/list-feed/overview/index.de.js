customElements.whenDefined('sf-list-feed').then(() => {
  SF.language.register('sf-list-feed', 'de', {
    "earlier-text": "Ältere Einträge anzeigen",
    "empty-text": "Keine Einträge",
    "latest-label": "Zum neuesten Eintrag",
    "loading-earlier-text": "Ältere Einträge werden geladen",
    "new-text": "Neu",
    "log-label": "Protokoll",
    "region-label": "Feed",
    "you-text": "Sie"
  });
});

// Die Seite gibt dem Feed die Kommentare, beantwortet Anfragen nach älteren
// Einträgen und fügt einen eigenen Kommentar hinzu.
const comments = [
  ['c3', 'anna', 'Anna', 'Der Katalogentwurf ist fertig.'],
  ['c4', 'anna', 'Anna', 'Sehen Sie sich bitte die Filter an.'],
  ['c5', 'me', 'Sie', 'Ich habe sie geprüft. Der Preisfilter sollte an erster Stelle stehen.'],
  ['c6', 'anna', 'Anna', 'Ich passe das an und schicke eine neue Version.'],
  ['c7', 'ivan', 'Ivan', 'Ich bereite die Filtertexte bis heute Abend vor.'],
  ['c8', 'me', 'Sie', 'Danke! Dann gehen wir morgen live.'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': 'Sie', own: true, text: 'Anna, wie weit ist der Katalog?'},
  {id: 'c2', author: 'anna', 'author-name': 'Anna', text: 'Ich bin fast fertig und zeige ihn heute.'},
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
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': 'Sie', own: true, text: `Kommentar ${next}`}});
    next += 1;
  });
};

initialize();
