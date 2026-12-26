// Un menú con una búsqueda: la búsqueda en el propio menú pone el campo por encima de las filas. El campo permanece donde está mientras las filas se desplazan en su propia área debajo de él; la ciudad elegida está marcada por el relleno de la fila.

const CITIES = [
  'Madrid', 'San Petersburgo', 'Novosibirsk', 'Yekaterinburg', 'Sevilla', 'Nizhny Novgorod',
  'Chelyabinsk', 'Valencia', 'Omsk', 'Rostov-na-Donu', 'Ufa', 'Krasnoyarsk',
  'Voronezh', 'Perm', 'Volgograd', 'Krasnodar', 'Saratov', 'Tyumen',
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-city]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'Sevilla';

  const rows = () => CITIES.map((city) => ({id: city, text: city, kind: 'radio', checked: city === current}));
  menu.search = {placeholder: 'Encontrar ciudad', empty: 'No se encontró nada'};
  menu.entries = rows();

  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `Ciudad: ${current}`;
    menu.entries = rows();
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
