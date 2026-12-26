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

// Die Anwendung bestimmt die Darstellung. renderItem liefert einen Knoten.
// Eigene Beiträge stehen am Zeilenende. Beiträge des Assistenten haben einen dezenten Hintergrund.
const entries = [
  {id: 'a1', author: 'me', own: true, text: 'Wie viele Bestellungen sind gestern eingegangen?'},
  {id: 'a2', author: 'assistant', 'author-name': 'Assistent', text: 'Gestern gingen 42 Bestellungen ein, acht mehr als vorgestern.'},
  {id: 'a3', author: 'me', own: true, text: 'Und wie viele davon wurden bezahlt?'},
  {id: 'a4', author: 'assistant', 'author-name': 'Assistent', text: '37 wurden bezahlt, bei fünf steht die Zahlung noch aus.'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-render');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.renderItem = (entry, {own}) => {
    const node = document.createElement('article');
    node.setAttribute('aria-label', own ? 'Sie' : entry['author-name']);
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
