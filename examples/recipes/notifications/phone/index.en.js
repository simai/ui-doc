(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: 'New order 1042', supporting: '3,490 RUB · 5 minutes ago', icon: 'shopping_bag'},
    {id: 'n2', text: 'Customer reply', supporting: 'Order 1038 · hour ago', icon: 'chat'},
    {id: 'n3', text: 'Certificate expires in 5 days', supporting: 'nord-wind.ru · yesterday', icon: 'warning'},
  ], options: {hasMore: false}});
})();
