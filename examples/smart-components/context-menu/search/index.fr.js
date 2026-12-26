// La propriété de recherche du menu place le champ au-dessus des lignes.
// Le champ reste fixe pendant que les lignes défilent dans leur propre zone.
// Un fond met en évidence la ville sélectionnée.

const CITIES = [
  'Paris', 'Marseille', 'Toulouse', 'Nice', 'Lyon', 'Nantes',
  'Montpellier', 'Strasbourg', 'Bordeaux', 'Lille', 'Rennes', 'Reims',
  'Toulon', 'Grenoble', 'Angers', 'Dijon', 'Brest', 'Tours',
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-city]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'Lyon';

  const rows = () => CITIES.map((city) => ({id: city, text: city, kind: 'radio', checked: city === current}));
  menu.search = {placeholder: 'Rechercher une ville', empty: 'Aucun résultat'};
  menu.entries = rows();

  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `Ville: ${current}`;
    menu.entries = rows();
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
