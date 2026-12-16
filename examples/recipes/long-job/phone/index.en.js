(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelector('#phone-job').steps = [
    {id: 'read', title: 'Reading file', state: 'done', duration: 8200},
    {id: 'write', title: 'Saving products', state: 'running'},
    {id: 'images', title: 'Images', state: 'waiting'},
  ];
})();
