(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: 'Shop „Nordwind“', supporting: 'nord-wind.ru · Shop', icon: 'storefront'},
    {id: 's3', text: 'Reiseblog', supporting: 'travel-notes.ru · Blog', icon: 'article', badge: {text: 'Zertifikat', tone: 'warning'}},
    {id: 's9', text: 'Café am Stadtpark', supporting: 'sadovaya.coffee · Unternehmensprofil', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
