(async () => {
  const NEWS = [
    {id: '1', title: 'Fall sale: save up to 30%', status: 'Published', author: 'Anna Kotova', date: 'November 14'},
    {id: '2', title: 'New oolongs from Fujian', status: 'Draft', author: 'Sergey Ivanov', date: 'November 13'},
    {id: '3', title: 'Holiday opening hours', status: 'Published', author: 'Anna Kotova', date: 'November 10'},
    {id: '4', title: 'How to brew pu-erh', status: 'Published', author: 'Irina Kotova', date: 'November 2'},
    {id: '5', title: 'Workshop November 23', status: 'Scheduled', author: 'Sergey Ivanov', date: 'November 1'},
  ];
  const word = (n) => n === 1 ? 'article' : 'articles';
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: 'Title', list: 'title'},
    {key: 'status', label: 'Status', list: 'fact'},
    {key: 'author', label: 'Author', list: 'supporting'},
    {key: 'date', label: 'Date', list: 'supporting'},
  ];
  table.rows = rows;

  // When at least one row is selected, the toolbar above the list changes to “N selected”.
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `${ids.length} selected`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `Published: ${selected.length} ${word(selected.length)}`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `Unpublished: ${ids.length} ${word(ids.length)}`, action: {label: 'Restore', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `Delete ${ids.length} ${word(ids.length)}?`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `Delete ${ids.length} ${word(ids.length)}`);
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
      SF.notify({status: 'neutral', icon: 'delete', title: `Deleted ${ids.length} ${word(ids.length)}`,
        action: {label: 'Undo', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
