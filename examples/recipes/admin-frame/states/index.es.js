const SHORT = [{id: 'pages', label: 'Páginas', href: '#pages', icon: 'description'}, {id: 'orders', label: 'Pedidos', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: 'Usuarios', href: '#users', icon: 'group'}];
const ADMIN = [{group: true, label: 'Sitio', items: [{id: 'pages', label: 'Páginas', href: '#pages', icon: 'description'}, {id: 'catalog', label: 'Catálogo', icon: 'category', children: [{id: 'goods', label: 'Productos', href: '#goods'}, {id: 'filters', label: 'Filtros de agua', href: '#filters'}]}, {id: 'orders', label: 'Pedidos', href: '#orders', icon: 'shopping_bag', count: 12}]}, {group: true, label: 'Administración', items: [{id: 'users', label: 'Usuarios', href: '#users', icon: 'group'}, {id: 'backups', label: 'Copias de seguridad', href: '#backups', icon: 'backup'}]}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT)));
  document.querySelectorAll('sf-menu[data-menu="admin"]').forEach((m) => m.setAttribute('items', JSON.stringify(ADMIN)));
});
