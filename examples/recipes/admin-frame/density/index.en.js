const SHORT = [{id: 'pages', label: 'Pages', href: '#pages', icon: 'description'}, {id: 'orders', label: 'Orders', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: 'Users', href: '#users', icon: 'group'}];
customElements.whenDefined('sf-menu').then(() => document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT))));
