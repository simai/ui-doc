(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: 'Inviato', text: '10 novembre'},
    {label: 'Approvato dal manager', text: '11 novembre'},
    {label: 'Risorse umane', text: 'in esame'},
    {label: 'Decisione'},
  ];
})();
