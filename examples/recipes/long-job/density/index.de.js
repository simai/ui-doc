(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: 'Einlesen der Datei', state: 'done', duration: 8200},
      {id: 'write', title: 'Speichern der Artikel', state: 'running'},
      {id: 'images', title: 'Bilder', state: 'waiting'},
    ];
  });
})();
