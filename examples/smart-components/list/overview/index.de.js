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

// Die Liste stellt die Zeilen dar. Die Seite liefert Daten, speichert die offene
// Zeile und führt Aktionen aus. Das Protokoll zeigt die Ereignisse.
const letters = [
  {id: 'l1', text: 'Webinareinladung', supporting: 'Geändert am 27. Oktober', icon: 'mail'},
  {id: 'l2', text: 'Neuigkeiten im November', supporting: 'Entwurf', icon: 'mail'},
  {id: 'l3', text: 'Oktoberrechnung', supporting: 'An 3.210 Empfänger gesendet', icon: 'mail'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-overview');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'copy', text: 'Kopieren', icon: 'content_copy'},
    {id: 'delete', text: 'Löschen', icon: 'delete', destructive: true},
  ];
  list.setItems({items: letters, options: {hasMore: false}});
  list.selected = 'l2';
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    const [id] = event.detail.ids;
    if (event.detail.action === 'delete') list.detach(id);
  });
};

initialize();
