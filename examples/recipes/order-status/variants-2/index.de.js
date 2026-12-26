(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: 'Eingereicht', text: '10. November'},
    {label: 'Von der Führungskraft bestätigt', text: '11. November'},
    {label: 'Personalabteilung', text: 'Wird geprüft'},
    {label: 'Entscheidung'},
  ];
})();
