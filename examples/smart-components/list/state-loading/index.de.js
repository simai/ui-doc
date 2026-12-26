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
