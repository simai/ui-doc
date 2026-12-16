(async () => {
  const NEWS = [
    {id: '1', title: 'Vendita in autunno: risparmia fino al 30%', status: 'Pubblicato', author: 'Anna Conti', date: '14 novembre'},
    {id: '2', title: 'Nuovi Oolong dal Fujian', status: 'Progetto', author: 'Sergej Ivanov', date: '13 novembre'},
    {id: '3', title: 'Orari di apertura delle vacanze', status: 'Pubblicato', author: 'Anna Conti', date: '10 novembre'},
    {id: '4', title: 'Come preparare il pu-erh', status: 'Pubblicato', author: 'Irene Conti', date: '2 novembre'},
    {id: '5', title: 'Workshop 23 novembre', status: 'Programmato', author: 'Sergio Riva', date: '1 novembre'},
  ];
  const word = (n) => n === 1 ? 'articolo' : 'articoli';
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: 'Titolo', list: 'title'},
    {key: 'status', label: 'Stato', list: 'fact'},
    {key: 'author', label: 'Autore', list: 'supporting'},
    {key: 'date', label: 'Data', list: 'supporting'},
  ];
  table.rows = rows;

  // Appena l’utente seleziona una riga, la barra dell’elenco diventa «N selezionati».
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `${ids.length} selezionato`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `Pubblicato: ${selected.length} ${word(selected.length)}`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `Non pubblicato: ${ids.length} ${word(ids.length)}`, action: {label: 'Ripristina', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `Elimina ${ids.length} ${word(ids.length)}?`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `Elimina ${ids.length} ${word(ids.length)}`);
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
      SF.notify({status: 'neutral', icon: 'delete', title: `Eliminato ${ids.length} ${word(ids.length)}`,
        action: {label: 'Annulla', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
