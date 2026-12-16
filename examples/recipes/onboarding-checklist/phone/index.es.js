(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: 'Elegir el diseño', supporting: 'Listo', icon: 'check_circle'},
    {id: 'logo', text: 'Añadir el logotipo', supporting: 'Listo', icon: 'check_circle'},
    {id: 'page', text: 'Crear la primera página', supporting: 'Listo', icon: 'check_circle'},
    {id: 'domain', text: 'Conectar un dominio al sitio de la tienda', supporting: '5 minutos', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Invitar al equipo', supporting: '1 minuto', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
