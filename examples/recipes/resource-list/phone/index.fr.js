(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: 'Le magasin « Nord Vents »»', supporting: 'vent-du-nord.example · Boutique', icon: 'storefront'},
    {id: 's3', text: 'Blog de voyage', supporting: 'carnet-de-voyage.example · Blog', icon: 'article', badge: {text: 'Certificat', tone: 'warning'}},
    {id: 's9', text: 'Café de la rue du Jardin', supporting: 'sadovaya.coffee · Site vitrine', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
