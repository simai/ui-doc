(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-state="none"]').setItems({items: [
    {id: 'theme', text: 'Escolher um design', supporting: '1 minuto', icon: 'radio_button_unchecked'},
    {id: 'logo', text: 'Adicionar um logotipo', supporting: '2 minutos', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Conectar um domínio', supporting: '5 minutos', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
