(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: 'File di lettura', state: 'done', duration: 8200},
      {id: 'write', title: 'Salvataggio prodotti', state: 'running'},
      {id: 'images', title: 'Immagini', state: 'waiting'},
    ];
  });
})();
