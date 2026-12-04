const MANY = ['Catálogo', 'Entrega', 'Servicio', 'Sobre la empresa', 'Contacto', 'Artículos', 'Ofertas', 'Venta al por mayor', 'Empleo', 'Garantía']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
