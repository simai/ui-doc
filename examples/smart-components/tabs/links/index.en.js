// Every tab has href: the row is a strip of links, the current one says aria-current="page".
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: 'Order', href: '#order-main'},
    {key: 'goods', label: 'Products', count: 3, href: '#order-goods'},
    {key: 'delivery', label: 'Delivery', href: '#order-delivery'},
    {key: 'history', label: 'History', href: '#order-history'},
  ]);
})();
