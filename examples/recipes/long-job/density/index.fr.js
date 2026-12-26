(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: 'Lecture de fichier', state: 'done', duration: 8200},
      {id: 'write', title: 'Enregistrement des articles', state: 'running'},
      {id: 'images', title: 'Images', state: 'waiting'},
    ];
  });
})();
