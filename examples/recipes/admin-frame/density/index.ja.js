const SHORT = [{id: 'pages', label: 'ページ', href: '#pages', icon: 'description'}, {id: 'orders', label: '注文', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: 'ユーザー', href: '#users', icon: 'group'}];
customElements.whenDefined('sf-menu').then(() => document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT))));
