customElements.whenDefined('sf-tile-metric').then(() => {
  SF.language.register('sf-tile-metric', 'de', {
    "untitled": "Kennzahl",
    "no-value": "—",
    "loading": "Wird geladen",
    "limit": "{value} von {max}",
    "limit-name": "{label}: belegt",
    "change-up": "Anstieg",
    "change-down": "Rückgang",
    "change-flat": "Keine Änderung",
    "status-success": "Erfolg",
    "status-info": "Information",
    "status-warning": "Warnung",
    "status-error": "Fehler"
  });
});

// Eine Kachel mit openable bildet eine Schaltfläche. Sie löst sf-tile-metric-open
// mit der Element-ID aus. Die Seite öffnet die Details selbst.

const initialize = async () => {
  await customElements.whenDefined('sf-tile-metric');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-tile-metric-open', (event) => {
    docara.example.log('sf-tile-metric-open', event.detail);
  });
};

initialize();
