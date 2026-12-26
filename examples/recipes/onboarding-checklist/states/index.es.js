(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-state="none"]').setItems({items: [
    {id: 'theme', text: 'Elegir el diseño', supporting: '1 minuto', icon: 'radio_button_unchecked'},
    {id: 'logo', text: 'Añadir el logotipo', supporting: '2 minutos', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Conectar el dominio', supporting: '5 minutos', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
