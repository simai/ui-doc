const MANY = ['Catálogo', 'Entrega', 'Serviço', 'Sobre nós', 'Contato', 'Artigos', 'Ofertas especiais', 'Por atacado', 'Carreiras', 'Garantia']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
