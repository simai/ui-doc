(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: 'Reading file', state: 'done', duration: 8200},
      {id: 'write', title: 'Saving products', state: 'running'},
      {id: 'images', title: 'Images', state: 'waiting'},
    ];
  });
})();
