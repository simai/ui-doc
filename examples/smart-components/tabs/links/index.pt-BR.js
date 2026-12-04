// Cada aba tem href: a linha é uma sequência de links, o atual indica aria-current="page".
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: 'Pedido', href: '#order-main'},
    {key: 'goods', label: 'Produtos', count: 3, href: '#order-goods'},
    {key: 'delivery', label: 'Entrega', href: '#order-delivery'},
    {key: 'history', label: 'Histórico', href: '#order-history'},
  ]);
})();
