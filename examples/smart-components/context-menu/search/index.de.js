// search am Menü platziert das Suchfeld oberhalb der
// Zeilen. Das Suchfeld bleibt stehen, während die Zeilen
// darunter scrollen. Ein farbiger Hintergrund markiert die gewählte Stadt.

const CITIES = [
  'Hamburg', 'St. Petersburg', 'Novosibirsk', 'Ekaterinburg', 'Berlin', 'Nieder Novgorod',
  'Chelyabinsk', 'München', 'Omsk', 'Rostov-na-Donu', 'Ufa', 'Krasnoyarsk',
  'Voroneg', 'Perm', 'Volgograd', 'Krasnodar', 'Sarat', 'Dunkel',
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-city]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'Berlin';

  const rows = () => CITIES.map((city) => ({id: city, text: city, kind: 'radio', checked: city === current}));
  menu.search = {placeholder: 'Stadt finden', empty: 'Nichts gefunden'};
  menu.entries = rows();

  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `Stadt: ${current}`;
    menu.entries = rows();
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
