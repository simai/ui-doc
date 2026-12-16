// Alle Einträge besitzen href. Die Leiste besteht aus Links. Der aktuelle Link trägt aria-current="page".
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: 'Bestellung', href: '#order-main'},
    {key: 'goods', label: 'Produkte', count: 3, href: '#order-goods'},
    {key: 'delivery', label: 'Lieferung', href: '#order-delivery'},
    {key: 'history', label: 'Verlauf', href: '#order-history'},
  ]);
})();
