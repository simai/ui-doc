(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: 'Lendo o arquivo', state: 'done', duration: 8200},
      {id: 'write', title: 'Salvando os produtos', state: 'running'},
      {id: 'images', title: 'Imagens', state: 'waiting'},
    ];
  });
})();
