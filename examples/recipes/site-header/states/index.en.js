const MANY = ['Catalog', 'Delivery', 'Service', 'About us', 'Contact', 'Articles', 'Special offers', 'Wholesale', 'Careers', 'Warranty']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
