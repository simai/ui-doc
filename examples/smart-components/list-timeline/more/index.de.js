customElements.whenDefined('sf-list-timeline').then(() => {
  SF.language.register('sf-list-timeline', 'de', {
    "empty-text": "Noch keine Ereignisse",
    "more": "Mehr anzeigen",
    "loading": "Wird geladen …",
    "today": "Heute",
    "yesterday": "Gestern",
    "tomorrow": "Morgen",
    "status-success": "Abgeschlossen",
    "status-warning": "Warnung",
    "status-error": "Fehler",
    "status-info": "Information",
    "state-done": "Abgeschlossen",
    "state-current": "Aktuell",
    "state-upcoming": "Bevorstehend",
    "step-status-success": "Erfolgreich",
    "step-status-warning": "Mit Warnung",
    "step-status-error": "Mit Fehler",
    "run-changes": {
      "one": "{n} weitere Änderung",
      "other": "{n} weitere Änderungen"
    },
    "run-events": {
      "one": "{n} weiteres Ereignis",
      "other": "{n} weitere Ereignisse"
    }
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
