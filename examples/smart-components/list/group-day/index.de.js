customElements.whenDefined('sf-list').then(() => {
  SF.language.register('sf-list', 'de', {
    "actions-label": "Aktionen: {text}",
    "count-label": {
      "one": "{n} ungelesene Nachricht",
      "other": "{n} ungelesene Nachrichten"
    },
    "empty-text": "Hier gibt es noch keine Einträge",
    "files-drop-text": "Loslassen, um in „{target}“ hochzuladen",
    "label": "Liste",
    "loading-more-text": "Wird geladen …",
    "loading-text": "Liste wird geladen",
    "more-text": "Mehr anzeigen",
    "pick-label": "{text} auswählen",
    "pinned-text": "Angeheftet",
    "rename-label": "Neuer Name",
    "rename-text": "Umbenennen",
    "undated-text": "Ohne Datum",
    "ungrouped-text": "Sonstige",
    "unread-text": "Ungelesen",
    "untitled-text": "Ohne Titel"
  });
});

customElements.whenDefined('sf-time').then(() => {
  SF.language.register('sf-time', 'de', {
    "date-at": "{date} um {time}",
    "just-now": "gerade eben",
    "yesterday-at": "{day}, {time}",
    "zone-europe-moscow": "Moskau"
  });
});

// group-by="day" gruppiert nach Kalendertagen in der Zeitzone der lesenden
// Person. Die Beispieldaten beziehen sich auf den aktuellen Zeitpunkt.
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: 'Artikel zurückgeben', supporting: 'Assistent: Stellen Sie einen Antrag…', date: hoursAgo(0.5)},
    {id: 't2', text: 'Quartalsplan', supporting: 'Sie: Schicke ich morgen', date: hoursAgo(26)},
    {id: 't3', text: 'Zugriff auf Berichte', date: hoursAgo(28)},
    {id: 't4', text: 'Tarife', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
