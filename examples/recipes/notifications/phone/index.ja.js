(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: '新しい注文 1042', supporting: '3 490 円 · 5 1分前', icon: 'shopping_bag'},
    {id: 'n2', text: '買い手の答え', supporting: '注文 1038 · 1時間前', icon: 'chat'},
    {id: 'n3', text: '証明書は終了 5 日々', supporting: 'nord-wind.ru · 昨日', icon: 'warning'},
  ], options: {hasMore: false}});
})();
