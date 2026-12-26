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

customElements.whenDefined('sf-pagination').then(() => {
  SF.language.register('sf-pagination', 'de', {
    "action-apply-text": "Anwenden",
    "action-choose-label": "Aktion auswählen",
    "action-for-all-label": "Auf alle anwenden",
    "actions-label": "Aktionen für ausgewählte Einträge",
    "actions-region-label": "Aktionen für die Auswahl",
    "aria-label": "Ergebnisseiten",
    "clear-selection-label": "Auswahl aufheben",
    "counting-label": "Wird gezählt",
    "cursor-next-text": "Nächste Seite",
    "first-label": "Erste Seite",
    "last-label": "Letzte Seite",
    "next-label": "Nächste Seite",
    "next-text": "Nächste Seite",
    "of-pages": "Seite {page} von {count}",
    "page-field-label": "Seitennummer:",
    "page-label": "Seitennummer",
    "page-size-label": "Einträge pro Seite:",
    "page-size-text": "{size} pro Seite",
    "pages-label": "Seiten:",
    "previous-label": "Vorherige Seite",
    "previous-text": "Zurück",
    "range": "{from}–{to} von {total}",
    "range-many": "{from}–{to}, weitere vorhanden",
    "selected-label": "Ausgewählt:",
    "show-count-label": "Anzahl",
    "show-more-count": "{count} weitere anzeigen",
    "show-more-text": "Mehr anzeigen",
    "shown": "{shown} von {total} angezeigt",
    "title-page": "Seite {page}",
    "total-label": "Gesamt:"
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

// Am Listenende steht sf-pagination mit appearance="more". Die Seite
// liefert bei einer Anfrage die nächste Seite.
const versions = (from, count) => Array.from({length: count}, (_, index) => {
  const number = from - index;
  return {id: `v${number}`, text: `Version ${number}`, supporting: number % 2 ? 'Veröffentlicht' : 'Entwurf'};
});

const initialize = async () => {
  await Promise.all([customElements.whenDefined('sf-list'), customElements.whenDefined('sf-pagination')]);
  const list = document.querySelector('#list-more');
  const end = document.querySelector('#list-more-end');
  if (!list || !end || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: versions(12, 4)});
  let shown = 1;
  end.addEventListener('sf-pagination-load-more', () => {
    end.setAttribute('show-more-busy', '');
    setTimeout(() => {
      list.appendItems({items: versions(12 - shown * 4, 4)});
      shown += 1;
      end.setAttribute('current', String(shown));
      end.removeAttribute('show-more-busy');
    }, 500);
  });
};

initialize();
