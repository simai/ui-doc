// “Catálogo” tiene una región: “catálogo”: abre un área tan amplia como el encabezado, una columna por subsección. <template slot="region-catalog"> dentro del menú, el área se extrae de los hijos del elemento. Para mostrarlo sin hacer clic, el ejemplo lo abre desde el código; la fila lo cierra cuando se mueve secciones dentro o fuera de “Otro”, y el ejemplo lo abre de nuevo hasta que el lector abre o cierra una rama.
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-region');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
