const SHORT = [{id: 'pages', label: 'Pages', href: '#pages', icon: 'description'}, {id: 'orders', label: 'Orders', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: 'Users', href: '#users', icon: 'group'}];
const ADMIN = [{group: true, label: 'Website', items: [{id: 'pages', label: 'Pages', href: '#pages', icon: 'description'}, {id: 'catalog', label: 'Catalog', icon: 'category', children: [{id: 'goods', label: 'Products', href: '#goods'}, {id: 'filters', label: 'Water filters', href: '#filters'}]}, {id: 'orders', label: 'Orders', href: '#orders', icon: 'shopping_bag', count: 12}]}, {group: true, label: 'Management', items: [{id: 'users', label: 'Users', href: '#users', icon: 'group'}, {id: 'backups', label: 'Backups', href: '#backups', icon: 'backup'}]}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT)));
  document.querySelectorAll('sf-menu[data-menu="admin"]').forEach((m) => m.setAttribute('items', JSON.stringify(ADMIN)));
});
