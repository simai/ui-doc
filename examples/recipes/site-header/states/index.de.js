const MANY = ['Katalog', 'Versand', 'Service', 'Über uns', 'Kontakt', 'Artikel', 'Angebote', 'Großhandel', 'Stellenangebote', 'Garantie']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
