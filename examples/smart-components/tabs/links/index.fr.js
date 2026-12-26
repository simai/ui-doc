// Chaque entrée a un href. La barre contient des liens avec aria-current="page" sur le lien actif.
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: 'Commande', href: '#order-main'},
    {key: 'goods', label: 'Produits', count: 3, href: '#order-goods'},
    {key: 'delivery', label: 'Livraison', href: '#order-delivery'},
    {key: 'history', label: 'Historique', href: '#order-history'},
  ]);
})();
