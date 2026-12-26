(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: 'Tienda «Viento del Norte»', supporting: 'viento-del-norte.example · Tienda', icon: 'storefront'},
    {id: 's3', text: 'Blog de viajes', supporting: 'travel-notes.example · Blog', icon: 'article', badge: {text: 'Certificado', tone: 'warning'}},
    {id: 's9', text: 'Cafetería de la calle Jardín', supporting: 'sadovaya.coffee · Sitio de presentación', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
