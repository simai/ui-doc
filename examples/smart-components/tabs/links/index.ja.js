// 各タブの href は、行がリンクのストリップであり、現在のタブは aria-current="page" と表示します。
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: '注文', href: '#order-main'},
    {key: 'goods', label: '商品', count: 3, href: '#order-goods'},
    {key: 'delivery', label: '配送', href: '#order-delivery'},
    {key: 'history', label: '歴史', href: '#order-history'},
  ]);
})();
