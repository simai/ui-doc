(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-demo="do"]').setItems({items: [
    {id: 'theme', text: 'Escolher um design', supporting: 'Concluído', icon: 'check_circle'},
    {id: 'logo', text: 'Adicionar um logotipo', supporting: '2 minutos', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Conectar um domínio', supporting: '5 minutos', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
