const SHORT = [{id: 'pages', label: 'Pagine', href: '#pages', icon: 'description'}, {id: 'orders', label: 'Ordini', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: 'Utenti', href: '#users', icon: 'group'}];
const ADMIN = [{group: true, label: 'Sito web', items: [{id: 'pages', label: 'Pagine', href: '#pages', icon: 'description'}, {id: 'catalog', label: 'Catalogo', icon: 'category', children: [{id: 'goods', label: 'Prodotti', href: '#goods'}, {id: 'filters', label: 'Filtri per acqua', href: '#filters'}]}, {id: 'orders', label: 'Ordini', href: '#orders', icon: 'shopping_bag', count: 12}]}, {group: true, label: 'Gestione', items: [{id: 'users', label: 'Utenti', href: '#users', icon: 'group'}, {id: 'backups', label: 'Backup', href: '#backups', icon: 'backup'}]}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT)));
  document.querySelectorAll('sf-menu[data-menu="admin"]').forEach((m) => m.setAttribute('items', JSON.stringify(ADMIN)));
});
