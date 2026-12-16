const SHORT = [{id: 'pages', label: '페이지', href: '#pages', icon: 'description'}, {id: 'orders', label: '주문', href: '#orders', icon: 'shopping_bag', count: 12}, {id: 'users', label: '사용자', href: '#users', icon: 'group'}];
customElements.whenDefined('sf-menu').then(() => document.querySelectorAll('sf-menu[data-menu="short"]').forEach((m) => m.setAttribute('items', JSON.stringify(SHORT))));
