(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: 'North Wind Store', supporting: 'north-wind.example · Store', icon: 'storefront'},
    {id: 's3', text: 'Travel blog', supporting: 'travel-notes.example · Blog', icon: 'article', badge: {text: 'Certificate', tone: 'warning'}},
    {id: 's9', text: 'Garden Street Coffee', supporting: 'gardenstreet.example · Business site', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
