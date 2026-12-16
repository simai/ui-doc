const SITE = [{id: 'products', label: 'Products', href: '#p'}, {id: 'docs', label: 'Documentation', href: '#d'}, {id: 'effects', label: 'Effects', href: '#e'}, {id: 'blog', label: 'Blog', href: '#b'}];
const SHOP = [{id: 'catalog', label: 'Catalog', href: '#catalog'}, {id: 'delivery', label: 'Delivery', href: '#delivery'}, {id: 'service', label: 'Service', href: '#service'}, {id: 'contacts', label: 'Contact', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
