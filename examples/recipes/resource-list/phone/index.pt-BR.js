(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: 'Loja Vento Norte', supporting: 'Norte-wind.example · Loja', icon: 'storefront'},
    {id: 's3', text: 'Blog de viagens', supporting: 'viagens-notes.example · Blog', icon: 'article', badge: {text: 'Certificado', tone: 'warning'}},
    {id: 's9', text: 'Jardim Rua Café', supporting: 'gardenstreet.example · site de negócios', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
