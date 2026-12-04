const SITE = [{id: 'products', label: 'Produits', href: '#p'}, {id: 'docs', label: 'Documentation', href: '#d'}, {id: 'effects', label: 'Effets', href: '#e'}, {id: 'blog', label: 'Blog', href: '#b'}];
const SHOP = [{id: 'catalog', label: 'Catalogue', href: '#catalog'}, {id: 'delivery', label: 'Livraison', href: '#delivery'}, {id: 'service', label: 'Services', href: '#service'}, {id: 'contacts', label: 'Contacts', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
