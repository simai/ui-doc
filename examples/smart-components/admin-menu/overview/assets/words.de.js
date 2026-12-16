(() => {
  const messages = {
    "sf-search": {
      "label": "Website durchsuchen",
      "placeholder": "Website durchsuchen",
      "clear-label": "Suche leeren",
      "close-label": "Schließen",
      "back-label": "Zurück",
      "scopes-label": "Suchen in",
      "all-label": "Alle",
      "results-label": "Ergebnisse",
      "recent-label": "Zuletzt gesucht",
      "recent-clear-label": "Verlauf leeren",
      "recent-remove-label": "„{query}“ entfernen",
      "popular-label": "Häufig gesucht",
      "actions-label": "Schnellaktionen",
      "start-text": "Geben Sie einen Suchbegriff ein",
      "loading-text": "Suche läuft …",
      "error-text": "Die Suche ist derzeit nicht verfügbar",
      "empty-text": "Keine Ergebnisse für „{query}“",
      "count-text": {"one": "{n} Ergebnis", "other": "{n} Ergebnisse"},
      "key-select-label": "auswählen",
      "key-open-label": "öffnen",
      "key-clear-label": "leeren",
      "key-close-label": "schließen",
      "correction-text": "Meinten Sie „{query}“?",
      "preview-label": "Vorschau",
      "refused-text": "Für Sie nicht verfügbar",
      "action-text": "Der Befehl wurde nicht ausgeführt",
      "short-text": "Geben Sie weitere Zeichen ein",
      "forbidden-text": "Sie haben keinen Zugriff",
      "not-found-text": "Nicht mehr vorhanden"
    },
    "sf-settings": {
      "label": "Einstellungen",
      "tiles": "Schnelleinstellungen"
    }
  };
  const register = () => SF.language.registerAll("de", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
