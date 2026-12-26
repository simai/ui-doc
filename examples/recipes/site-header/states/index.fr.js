const MANY = ['Catalogue', 'Livraison', 'Services', 'À propos', 'Contacts', 'Articles', 'Offres spéciales', 'Commerce de gros', 'Offres d’emploi', 'Garantie']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
