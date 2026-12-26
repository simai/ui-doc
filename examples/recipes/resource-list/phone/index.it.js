(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: 'Negozio Vento del Nord', supporting: 'nord-wind.example · Negozio', icon: 'storefront'},
    {id: 's3', text: 'Blog di viaggio', supporting: 'viaggio-notes.example · Blog', icon: 'article', badge: {text: 'Certificato', tone: 'warning'}},
    {id: 's9', text: 'Garden Street Caffè', supporting: 'gardenstreet.example · Sito aziendale', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
