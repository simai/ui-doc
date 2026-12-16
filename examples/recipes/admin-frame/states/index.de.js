const SHORT = [{id: 'pages', label: 'Seiten', href: '#pages', icon: 'description'}, {id: 'orders', label: 'Bestellungen', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: 'Nutzer', href: '#users', icon: 'group'}];
const ADMIN = [{group: true, label: 'Website', items: [{id: 'pages', label: 'Seiten', href: '#pages', icon: 'description'}, {id: 'catalog', label: 'Katalog', icon: 'category', children: [{id: 'goods', label: 'Produkte', href: '#goods'}, {id: 'filters', label: 'Wasserfilter', href: '#filters'}]}, {id: 'orders', label: 'Bestellungen', href: '#orders', icon: 'shopping_bag', count: 12}]}, {group: true, label: 'Verwaltung', items: [{id: 'users', label: 'Nutzer', href: '#users', icon: 'group'}, {id: 'backups', label: 'Sicherungen', href: '#backups', icon: 'backup'}]}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT)));
  document.querySelectorAll('sf-menu[data-menu="admin"]').forEach((m) => m.setAttribute('items', JSON.stringify(ADMIN)));
});
