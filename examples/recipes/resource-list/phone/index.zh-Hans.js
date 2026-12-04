(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: '北风商城', supporting: 'nord-wind.example · 商城', icon: 'storefront'},
    {id: 's3', text: '旅行博客', supporting: 'travel-notes.example · 博客', icon: 'article', badge: {text: '证书', tone: 'warning'}},
    {id: 's9', text: '花园街咖啡馆', supporting: 'sadovaya.coffee · 企业展示站', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
