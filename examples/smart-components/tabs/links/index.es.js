// Cada pestaña tiene href: la fila es una tira de enlaces, la actual dice aria-current= "página".
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: 'Pedido', href: '#order-main'},
    {key: 'goods', label: 'Productos', count: 3, href: '#order-goods'},
    {key: 'delivery', label: 'Envío', href: '#order-delivery'},
    {key: 'history', label: 'Historial', href: '#order-history'},
  ]);
})();
