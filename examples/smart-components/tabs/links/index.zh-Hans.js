// 每个标签页都有 href，整行由链接组成，当前链接带有 aria-current="page"。
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: '订单', href: '#order-main'},
    {key: 'goods', label: '商品', count: 3, href: '#order-goods'},
    {key: 'delivery', label: '配送', href: '#order-delivery'},
    {key: 'history', label: '历史记录', href: '#order-history'},
  ]);
})();
