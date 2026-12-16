// Un menú para cada fila: “ ⁇ ” lo abre en el botón, el botón derecho en el puntero. SF.menu.open respuestas con la fila elegida o null.
document.querySelectorAll('[data-context-menu-demo="page-menu"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const result = demo.querySelector('[data-menu-result]');
  const entries = [
    {id: 'open', text: 'Abrir', icon: 'open_in_new'},
    {id: 'rename', text: 'Cambiar nombre', icon: 'edit'},
    {type: 'separator'},
    {id: 'delete', text: 'Eliminar', icon: 'delete', danger: true},
  ];
  const report = (row, choice) => {
    result.textContent = choice
      ? `${row.dataset.file}: seleccionado «${choice.entry?.text ?? choice.id}».`
      : `${row.dataset.file}: Menú cerrado sin selección.`;
  };
  demo.querySelectorAll('[data-row-menu]').forEach((button) => {
    const row = button.closest('li');
    button.addEventListener('click', async () => {
      const choice = await globalThis.SF?.menu?.open({anchor: button, entries, label: `Acciones del archivo ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
  demo.querySelectorAll('li').forEach((row) => {
    row.addEventListener('contextmenu', async (event) => {
      event.preventDefault();
      const choice = await globalThis.SF?.menu?.open({x: event.clientX, y: event.clientY, entries, label: `Acciones del archivo ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
});
