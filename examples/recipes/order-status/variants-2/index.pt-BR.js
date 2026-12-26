(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: 'Submetido', text: '10 de novembro'},
    {label: 'Aprovado pelo gestor', text: '11 de novembro'},
    {label: 'Recursos Humanos', text: 'Em revisão'},
    {label: 'Decisão'},
  ];
})();
