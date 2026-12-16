// search aggiunge un campo sopra le voci. Il campo rimane fermo mentre l’elenco scorre. Lo sfondo identifica la città selezionata.

const CITIES = [
  'Mosca', 'San Pietroburgo', 'Novosibirsk', 'Ekaterinburg', 'Kazan’', 'Nižnij Novgorod',
  'Čeljabinsk', 'Samara', 'Omsk', 'Rostov sul Don', 'Ufa', 'Krasnojarsk',
  'Bologna', 'Torino', 'Firenze', 'Verona', 'Padova', 'Bergamo',
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-city]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'Kazan’';

  const rows = () => CITIES.map((city) => ({id: city, text: city, kind: 'radio', checked: city === current}));
  menu.search = {placeholder: 'Cerca città', empty: 'Nessun risultato'};
  menu.entries = rows();

  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `Città: ${current}`;
    menu.entries = rows();
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
