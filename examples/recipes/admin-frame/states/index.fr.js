const SHORT = [{id: 'pages', label: 'Pages', href: '#pages', icon: 'description'}, {id: 'orders', label: 'Commandes', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: 'Utilisateurs', href: '#users', icon: 'group'}];
const ADMIN = [{group: true, label: 'Site', items: [{id: 'pages', label: 'Pages', href: '#pages', icon: 'description'}, {id: 'catalog', label: 'Catalogue', icon: 'category', children: [{id: 'goods', label: 'Produits', href: '#goods'}, {id: 'filters', label: 'Filtres à eau', href: '#filters'}]}, {id: 'orders', label: 'Commandes', href: '#orders', icon: 'shopping_bag', count: 12}]}, {group: true, label: 'Gestion', items: [{id: 'users', label: 'Utilisateurs', href: '#users', icon: 'group'}, {id: 'backups', label: 'Sauvegardes', href: '#backups', icon: 'backup'}]}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT)));
  document.querySelectorAll('sf-menu[data-menu="admin"]').forEach((m) => m.setAttribute('items', JSON.stringify(ADMIN)));
});
