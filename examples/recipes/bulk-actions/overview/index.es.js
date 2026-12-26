(async () => {
  const NEWS = [
    {id: '1', title: 'Rebajas de otoño: descuentos de hasta el 30 %', status: 'Publicado', author: 'Ana Costa', date: '14 de noviembre'},
    {id: '2', title: 'Nuevos tés oolong de Fujian', status: 'Borrador', author: 'Sergio Ibáñez', date: '13 de noviembre'},
    {id: '3', title: 'Horario durante los festivos', status: 'Publicado', author: 'Ana Costa', date: '10 de noviembre'},
    {id: '4', title: 'Cómo preparar té pu-erh', status: 'Publicado', author: 'Irene Costa', date: '2 de noviembre'},
    {id: '5', title: 'Taller práctico del 23 de noviembre', status: 'Programado', author: 'Sergio Ibáñez', date: '1 de noviembre'},
  ];
  const word = (n) => n === 1 ? 'noticia' : 'noticias';
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: 'Nombre', list: 'title'},
    {key: 'status', label: 'Estado', list: 'fact'},
    {key: 'author', label: 'Autor', list: 'supporting'},
    {key: 'date', label: 'Fecha', list: 'supporting'},
  ];
  table.rows = rows;

  // Al seleccionar al menos una fila, la barra de herramientas se sustituye por una barra con el recuento de filas seleccionadas.
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `Selección: ${ids.length}`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `Publicación completada: ${selected.length} ${word(selected.length)}`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `Retiradas de la publicación: ${ids.length} ${word(ids.length)}`, action: {label: 'Deshacer', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `¿Eliminar ${ids.length} ${word(ids.length)}?`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `Eliminar ${ids.length} ${word(ids.length)}`);
    const modal = $('sf-modal[modal-id="delete-news"]');
    modal.setAttribute('heading', question);
    await customElements.whenDefined('sf-modal');
    modal.open();
    confirm.addEventListener('sf-confirm-answer', (event) => {
      modal.close();
      if (!event.detail?.accepted) return;
      const before = rows;
      rows = rows.filter((row) => !ids.includes(row.id));
      table.rows = rows;
      clear();
      SF.notify({status: 'neutral', icon: 'delete', title: `Eliminación completada: ${ids.length} ${word(ids.length)}`,
        action: {label: 'Deshacer', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
