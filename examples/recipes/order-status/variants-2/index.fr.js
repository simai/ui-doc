(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: 'Demande déposée', text: '10 novembre'},
    {label: 'Acceptée par le chef', text: '11 novembre'},
    {label: 'Ressources humaines', text: 'en cours d’examen'},
    {label: 'Solution'},
  ];
})();
