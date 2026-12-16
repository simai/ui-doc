const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions', 'checkbox']);
  const bar = document.querySelector('#bulk-bar');
  const list = document.querySelector('#bulk-orders');
  let archived = [];

  bar.actions = [
    {id: 'paid', text: 'Marcar como pagados', icon: 'payments', 'done-text': 'Marcados'},
    {id: 'export', text: 'Exportar', icon: 'download', 'done-text': 'Exportado'},
    {id: 'archive', text: 'Archivar', icon: 'archive', undo: true},
    {id: 'delete', text: 'Eliminar', icon: 'delete', status: 'danger', 'done-text': 'Eliminado'},
  ];

  // La lista gestiona la selección y actualiza count con cada cambio.
  const boxes = () => [...list.querySelectorAll('sf-checkbox')];
  const selected = () => boxes().filter((box) => box.checked);
  const update = () => {
    bar.count = selected().length;
    bar.pageCount = boxes().length;
  };
  list.addEventListener('change', update);

  // La barra solicita la acción y pide confirmación si es destructiva. La lista la ejecuta.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id} = event.detail;
    const rows = selected().map((box) => box.closest('li'));
    if (id === 'archive') archived = rows;
    if (id === 'archive' || id === 'delete') rows.forEach((row) => row.remove());
    else selected().forEach((box) => { box.checked = false; });
    bar.result({id, ok: rows.length, failed: []});
    update();
  });

  // Si se pulsa «Deshacer» en el aviso de una acción reversible, la lista recupera las filas.
  bar.addEventListener('sf-bulk-actions-undo', () => {
    archived.forEach((row) => { row.querySelector('sf-checkbox').checked = false; });
    const order = (row) => Number(row.querySelector('sf-checkbox').dataset.id);
    list.append(...[...list.children, ...archived].sort((a, b) => order(a) - order(b)));
    archived = [];
    update();
  });

  // La × y Escape borran la selección.
  bar.addEventListener('sf-bulk-actions-clear', () => {
    boxes().forEach((box) => { box.checked = false; });
    update();
  });
};

start();
