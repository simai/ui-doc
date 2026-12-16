// Las mismas filas en los tres escalones de la escalera de tamaño.
const rows = [
  {id: 's1', text: 'Invitación por correo', supporting: 'Plantilla', icon: 'mail'},
  {id: 's2', text: 'Cuenta', supporting: 'Plantilla', icon: 'receipt'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  for (const list of document.querySelectorAll('[data-list-sizes-example]')) {
    if (list.dataset.exampleReady === 'true') continue;
    list.dataset.exampleReady = 'true';
    list.setItems({items: rows, options: {hasMore: false}});
  }
};

initialize();
