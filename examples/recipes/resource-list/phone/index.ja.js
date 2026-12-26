(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: '北風ストア', supporting: 'nord-wind.ru · ショップ', icon: 'storefront'},
    {id: 's3', text: '旅行ブログ', supporting: 'travel-notes.ru · ブログ', icon: 'article', badge: {text: '証明書', tone: 'warning'}},
    {id: 's9', text: '庭園カフェ', supporting: 'sadovaya.coffee · 会社案内', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
