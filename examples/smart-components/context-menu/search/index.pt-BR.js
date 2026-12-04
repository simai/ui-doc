// Um menu com busca: a busca no próprio menu coloca o campo acima das linhas. O campo permanece na mesma posição enquanto as linhas rolam em sua área específica abaixo; a cidade escolhida é destacada pelo preenchimento da linha.

const CITIES = [
  'Moscou', 'São Petersburgo', 'Novosibirsk', 'Ecaterimburgo', 'Campinas', 'Níjni Novgorod',
  'Cheliabinsk', 'Samara', 'Omsk', 'Rostov do Don', 'Recife', 'Krasnoiarsk',
  'Voronezh', 'Perm', 'Volgogrado', 'Krasnodar', 'Sarátovo', 'Tiumen',
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-city]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'Campinas';

  const rows = () => CITIES.map((city) => ({id: city, text: city, kind: 'radio', checked: city === current}));
  menu.search = {placeholder: 'Buscar cidade', empty: 'Nenhum resultado'};
  menu.entries = rows();

  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `Cidade: ${current}`;
    menu.entries = rows();
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
