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

// „Mehr anzeigen“ fordert sf-list-timeline-load-more an. Die Anwendung setzt loading,
// hängt die nächste Seite an items an und entfernt has-more nach der letzten Seite.
// Ein Link im Titel fordert zuerst sf-list-timeline-navigate an. Hier wird die Navigation abgebrochen.
const OLDER = [
  {id: 'php', time: '2026-10-20T15:30:00+03:00', icon: 'tune', title: 'PHP 8.3 für die Website aktiviert', actor: 'Anna'},
  {id: 'server', time: '2026-10-19T09:00:00+03:00', status: 'success', title: 'Server mit der Verwaltung verbunden', actor: 'Installationsprogramm'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-timeline');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const timeline = document.querySelector('#timeline-overview');
  timeline.addEventListener('sf-list-timeline-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-timeline-navigate', event.detail);
  });
  timeline.addEventListener('sf-list-timeline-load-more', (event) => {
    docara.example.log('sf-list-timeline-load-more', event.detail);
    timeline.loading = true;
    setTimeout(() => {
      timeline.items = [...timeline.items, ...OLDER];
      timeline.loading = false;
      timeline.hasMore = false;
    }, 800);
  });
};

initialize();
