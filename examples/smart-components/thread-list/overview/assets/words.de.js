(() => {
  const messages = {
    "sf-chat-threads": {
      "activity-done": "Fertig",
      "activity-failed": "Fehlgeschlagen",
      "activity-running": "Läuft",
      "activity-stopped": "Angehalten",
      "activity-waiting": "Wartet auf Ihre Eingabe",
      "archive-empty-text": "Das Archiv ist leer",
      "archive-text": "Archivieren",
      "archive-view": "Archiv",
      "back-text": "Zurück zu den Gesprächen",
      "create-text": "Neues Gespräch",
      "empty-text": "Noch keine Gespräche",
      "label": "Gespräche",
      "unarchive-text": "Wiederherstellen"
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
    "sf-dropdown": {
      "inherited": "Geerbt",
      "reset": "Geerbten Wert wiederherstellen",
      "described": "Geerbter Wert: {value}",
      "search": "Suchen",
      "empty": "Nicht ausgewählt",
      "value-missing": "Wählen Sie eine Option",
      "help": "Mehr zu: {label}",
      "nothing-found": "Nichts gefunden"
    }
  };
  const register = () => SF.language.registerAll("de", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
