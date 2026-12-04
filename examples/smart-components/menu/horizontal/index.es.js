// Una rama de la fila se abre desde la flecha al lado del nombre de la sección. Para mostrar los paneles sin hacer clic, el ejemplo abre la ruta a la página actual desde el código: “Catálogo” debajo de la fila, “Equipo de volcado” al lado. La fila cierra sus paneles cuando se mueve secciones dentro o fuera de “Otro”; hasta que el lector abre o cierra una rama, el ejemplo abre la ruta de nuevo entonces.
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-panels');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog', 'pumps']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
