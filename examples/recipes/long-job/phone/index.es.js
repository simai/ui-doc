(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelector('#phone-job').steps = [
    {id: 'read', title: 'Lectura del archivo', state: 'done', duration: 8200},
    {id: 'write', title: 'Guardado de productos', state: 'running'},
    {id: 'images', title: 'Imágenes', state: 'waiting'},
  ];
})();
