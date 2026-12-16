(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: '新订单 1042', supporting: '3,490 元 · 5 分钟前', icon: 'shopping_bag'},
    {id: 'n2', text: '买家回复', supporting: '订单 1038 · 1 小时前', icon: 'chat'},
    {id: 'n3', text: '证书将在 5 天后到期', supporting: 'nord-wind.example · 昨天', icon: 'warning'},
  ], options: {hasMore: false}});
})();
