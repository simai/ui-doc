// A página de registro: o cabeçalho carrega o caminho, um link para fora e Mais ações (⋯) para o
// os fatos são editados como uma seção; a história fica ao lado dele em um
// tela larga e abaixo dela em uma estreita.
const initialize = async () => {
  await Promise.all(['sf-menu-context', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  menu.entries = [
    {id: 'copy', text: 'Endereço de cópia', icon: 'content_copy'},
    {id: 'stop', text: 'Parar', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Excluir site', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
};

initialize();
