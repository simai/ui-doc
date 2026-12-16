// La cabecera contiene la ruta, un enlace al sitio y un menú «⋯».
// La tarjeta permite editar todos los detalles de la sección. El historial aparece a su lado
// en pantallas amplias y debajo en pantallas estrechas.
const initialize = async () => {
  await Promise.all(['sf-menu-context', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  menu.entries = [
    {id: 'copy', text: 'Copiar dirección', icon: 'content_copy'},
    {id: 'stop', text: 'Detener', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Eliminar sitio', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
};

initialize();
