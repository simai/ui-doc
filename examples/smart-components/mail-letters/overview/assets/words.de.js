(() => {
  const messages = {
    "sf-mail-letters": {
      "actions-label": "Aktionen für E-Mail: {title}",
      "actionsLabel": "Aktionen für E-Mail: {title}",
      "copy-text": "Kopieren",
      "copyText": "Kopieren",
      "create-text": "Neue E-Mail",
      "createText": "Neue E-Mail",
      "current-text": "aktuell geöffnet",
      "currentText": "aktuell geöffnet",
      "delete-text": "Löschen",
      "deleteText": "Löschen",
      "empty-heading": "Noch keine E-Mails",
      "emptyHeading": "Noch keine E-Mails",
      "empty-text": "Erstellen Sie eine E-Mail oder öffnen Sie ein Projekt aus einer Datei.",
      "emptyText": "Erstellen Sie eine E-Mail oder öffnen Sie ein Projekt aus einer Datei.",
      "nothing-found-heading": "Keine Ergebnisse",
      "nothingFoundHeading": "Keine Ergebnisse",
      "nothing-found-text": "Keine E-Mail hat diesen Titel.",
      "nothingFoundText": "Keine E-Mail hat diesen Titel.",
      "open-text": "Öffnen",
      "openText": "Öffnen",
      "order-changed-text": "Zuletzt geändert",
      "orderChangedText": "Zuletzt geändert",
      "order-label": "Sortierung",
      "orderLabel": "Sortierung",
      "order-title-text": "Nach Titel",
      "orderTitleText": "Nach Titel",
      "rename-text": "Umbenennen",
      "renameText": "Umbenennen",
      "search-label": "Nach Titel suchen",
      "searchLabel": "Nach Titel suchen"
    },
    "sf-list": {
      "actions-label": "Aktionen: {text}",
      "count-label": {
        "one": "{n} ungelesen",
        "other": "{n} ungelesen"
      },
      "empty-text": "Noch nichts vorhanden",
      "files-drop-text": "Loslassen, um in „{target}“ hochzuladen",
      "label": "Liste",
      "loading-more-text": "Wird geladen…",
      "loading-text": "Liste wird geladen",
      "more-text": "Mehr anzeigen",
      "pick-label": "{text} auswählen",
      "pinned-text": "Angeheftet",
      "rename-label": "Neuer Name",
      "rename-text": "Umbenennen",
      "undated-text": "Ohne Datum",
      "ungrouped-text": "Sonstige",
      "unread-text": "ungelesen",
      "untitled-text": "Ohne Titel"
    },
    "sf-empty-state": {
      "create": "Erstellen",
      "error-text": "Erneut versuchen",
      "error-title": "Laden fehlgeschlagen",
      "first-use-text": "Erstellen Sie den ersten Eintrag, dann erscheint er hier",
      "first-use-title": "Noch nichts vorhanden",
      "no-access-text": "Bitten Sie einen Administrator um Zugriff",
      "no-access-title": "Kein Zugriff",
      "no-data-text": "Sie erscheinen hier, sobald sie hinzugefügt wurden",
      "no-data-title": "Noch keine Einträge",
      "nothing-found-text": "Versuchen Sie eine andere Suche oder andere Filter",
      "nothing-found-title": "Nichts gefunden",
      "offline-text": "Prüfen Sie Ihre Verbindung; wir versuchen es erneut, sobald sie wieder da ist",
      "offline-title": "Keine Verbindung",
      "processing-share": "Erledigt",
      "processing-text": "Das kann einige Minuten dauern. Das Ergebnis erscheint hier; Sie können die Seite schließen",
      "processing-title": "Wird vorbereitet",
      "retry": "Erneut versuchen"
    },
    "sf-menu-context": {
      "close": "Schließen",
      "back": "Zurück",
      "on": "An",
      "off": "Aus",
      "selected": "{count} ausgewählt"
    }
  };
  const register = () => SF.language.registerAll("de", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
