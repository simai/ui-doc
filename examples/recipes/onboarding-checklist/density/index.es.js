(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelectorAll('[data-demo="density-start"]').forEach((list) => list.setItems({items: [
    {id: 'theme', text: 'Elegir el diseño', supporting: 'Listo', icon: 'check_circle'},
    {id: 'logo', text: 'Añadir el logotipo', supporting: '2 minutos', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Conectar el dominio', supporting: '5 minutos', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}}));
})();
