(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: 'Presentada', text: '10 de noviembre'},
    {label: 'Aprobada por el responsable', text: '11 de noviembre'},
    {label: 'Recursos Humanos', text: 'en revisión'},
    {label: 'Decisión'},
  ];
})();
