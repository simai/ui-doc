(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelector('#phone-job').steps = [
    {id: 'read', title: 'Lendo o arquivo', state: 'done', duration: 8200},
    {id: 'write', title: 'Salvando os produtos', state: 'running'},
    {id: 'images', title: 'Imagens', state: 'waiting'},
  ];
})();
