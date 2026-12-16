(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-sites')?.setItems({items: [
    {id: 's1', text: '노스윈드 상점', supporting: 'nord-wind.ru · 상점', icon: 'storefront'},
    {id: 's3', text: '여행 블로그', supporting: 'travel-notes.ru · 블로그', icon: 'article', badge: {text: '인증서', tone: 'warning'}},
    {id: 's9', text: '정원에서 커피', supporting: 'sadovaya.coffee · 비즈니스 카드', icon: 'local_cafe'},
  ], options: {hasMore: false}});
})();
