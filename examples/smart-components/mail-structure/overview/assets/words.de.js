(() => {
  const messages = {
    "sf-mail-structure": {
      "actions-label": "Aktionen für Block: {title}",
      "actionsLabel": "Aktionen für Block: {title}",
      "add-text": "Block hinzufügen",
      "addText": "Block hinzufügen",
      "delete-text": "Löschen",
      "deleteText": "Löschen",
      "down-text": "Nach unten verschieben",
      "downText": "Nach unten verschieben",
      "duplicate-text": "Duplizieren",
      "duplicateText": "Duplizieren",
      "empty-heading": "Ersten Block hinzufügen",
      "emptyHeading": "Ersten Block hinzufügen",
      "empty-text": "In der Bibliothek finden Sie Überschriften, Text, Schaltflächen, Produkte und weitere Blöcke.",
      "emptyText": "In der Bibliothek finden Sie Überschriften, Text, Schaltflächen, Produkte und weitere Blöcke.",
      "list-label": "E-Mail",
      "listLabel": "E-Mail",
      "pinned-text": "Kopf- und Fußbereich sind fest verankert. Sie können nur durch eine andere Variante ersetzt werden.",
      "pinnedText": "Kopf- und Fußbereich sind fest verankert. Sie können nur durch eine andere Variante ersetzt werden.",
      "replace-text": "Variante wechseln …",
      "replaceText": "Variante wechseln …",
      "settings-text": "E-Mail-Einstellungen",
      "settingsText": "E-Mail-Einstellungen",
      "up-text": "Nach oben verschieben",
      "upText": "Nach oben verschieben"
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
    }
  };
  const register = () => SF.language.registerAll("de", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
