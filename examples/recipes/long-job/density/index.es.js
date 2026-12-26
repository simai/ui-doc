(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: 'Lectura del archivo', state: 'done', duration: 8200},
      {id: 'write', title: 'Guardado de productos', state: 'running'},
      {id: 'images', title: 'Imágenes', state: 'waiting'},
    ];
  });
})();
