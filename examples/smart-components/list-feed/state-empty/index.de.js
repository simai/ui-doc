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

// Ohne Einträge erscheint der Slot empty anstelle der Spalte.
const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-empty');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.setItems({items: [], options: {hasMore: false}});
};

initialize();
