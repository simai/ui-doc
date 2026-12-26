(() => {
  const messages = {
    "sf-mail-library": {
      "add-text": "Hinzufügen",
      "addText": "Hinzufügen",
      "all-text": "Alle",
      "allText": "Alle",
      "category-label": "Kategorie",
      "categoryLabel": "Kategorie",
      "change-variant-text": "Variante wechseln:",
      "changeVariantText": "Variante wechseln:",
      "current-text": "aktuell in der E-Mail",
      "currentText": "aktuell in der E-Mail",
      "nothing-found-heading": "Keine Ergebnisse",
      "nothingFoundHeading": "Keine Ergebnisse",
      "nothing-found-text": "Versuchen Sie einen anderen Begriff. Die Suche berücksichtigt Namen und Zweck.",
      "nothingFoundText": "Versuchen Sie einen anderen Begriff. Die Suche berücksichtigt Namen und Zweck.",
      "search-label": "Block suchen",
      "searchLabel": "Block suchen"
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
