const SHORT = [{id: 'pages', label: 'الصفحات', href: '#pages', icon: 'description'}, {id: 'orders', label: 'الطلبات', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: 'المستخدمون', href: '#users', icon: 'group'}];
const ADMIN = [{group: true, label: 'الموقع', items: [{id: 'pages', label: 'الصفحات', href: '#pages', icon: 'description'}, {id: 'catalog', label: 'الكتالوج', icon: 'category', children: [{id: 'goods', label: 'المنتجات', href: '#goods'}, {id: 'filters', label: 'فلاتر المياه', href: '#filters'}]}, {id: 'orders', label: 'الطلبات', href: '#orders', icon: 'shopping_bag', count: 12}]}, {group: true, label: 'الإدارة', items: [{id: 'users', label: 'المستخدمون', href: '#users', icon: 'group'}, {id: 'backups', label: 'النسخ الاحتياطية', href: '#backups', icon: 'backup'}]}];
customElements.whenDefined('sf-menu').then(() => {
  document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT)));
  document.querySelectorAll('sf-menu[data-menu="admin"]').forEach((m) => m.setAttribute('items', JSON.stringify(ADMIN)));
});
