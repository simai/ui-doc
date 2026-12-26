(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: 'Escolher um design', supporting: 'Concluído', icon: 'check_circle'},
    {id: 'logo', text: 'Adicionar um logotipo', supporting: 'Concluído', icon: 'check_circle'},
    {id: 'page', text: 'Criar a primeira página', supporting: 'Concluído', icon: 'check_circle'},
    {id: 'domain', text: 'Conectar um domínio à loja', supporting: '5 minutos', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Convide colegas de equipe', supporting: '1 minuto', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
