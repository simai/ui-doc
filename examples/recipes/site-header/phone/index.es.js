const SITE = [{id: 'products', label: 'Productos', href: '#p'}, {id: 'docs', label: 'Documentación', href: '#d'}, {id: 'effects', label: 'Efectos', href: '#e'}, {id: 'blog', label: 'Blog', href: '#b'}];
const SHOP = [{id: 'catalog', label: 'Catálogo', href: '#catalog'}, {id: 'delivery', label: 'Entrega', href: '#delivery'}, {id: 'service', label: 'Servicio', href: '#service'}, {id: 'contacts', label: 'Contacto', href: '#contacts'}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="site"]').forEach((m) => m.setAttribute('items', JSON.stringify(SITE)));
  document.querySelectorAll('sf-menu[data-menu="shop"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHOP)));
});
