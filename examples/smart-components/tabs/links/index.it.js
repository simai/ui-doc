// Ogni scheda ha href. La barra contiene link e quello corrente espone aria-current="page".
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: 'Ordine', href: '#order-main'},
    {key: 'goods', label: 'Prodotti', count: 3, href: '#order-goods'},
    {key: 'delivery', label: 'Consegna', href: '#order-delivery'},
    {key: 'history', label: 'Cronologia', href: '#order-history'},
  ]);
})();
