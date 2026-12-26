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

// Die Seite lehnt einen leeren Namen ab und stellt den bisherigen Namen wieder her.
const initializeRenameExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-rename');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const folders = [
    {id: 'd1', text: 'Verträge', icon: 'folder'},
    {id: 'd2', text: 'Rechnungen', icon: 'folder'},
    {id: 'd3', text: 'Produktfotos', icon: 'folder'},
  ];
  list.setItems({items: folders, options: {hasMore: false}});
  list.addEventListener('sf-list-rename', (event) => {
    const folder = folders.find((item) => item.id === event.detail.id);
    if (!event.detail.text.trim()) {
      event.preventDefault();
      return;
    }
    if (folder) folder.text = event.detail.text;
  });
};

initializeRenameExample();
