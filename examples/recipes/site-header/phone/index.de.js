const SITE = [{id: 'products', label: 'Produkte', href: '#p'}, {id: 'docs', label: 'Dokumentation', href: '#d'}, {id: 'effects', label: 'Effekte', href: '#e'}, {id: 'blog', label: 'Blog', href: '#b'}];
const SHOP = [{id: 'catalog', label: 'Katalog', href: '#catalog'}, {id: 'delivery', label: 'Versand', href: '#delivery'}, {id: 'service', label: 'Service', href: '#service'}, {id: 'contacts', label: 'Kontakt', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
