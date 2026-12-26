(async () => {
  const NEWS = [
    {id: '1', title: 'Herbstaktion: bis zu 30 % Rabatt', status: 'Veröffentlicht', author: 'Anna Kotowa', date: '14. November'},
    {id: '2', title: 'Neue Oolong-Tees aus Fujian', status: 'Entwurf', author: 'Sergej Iwanow', date: '13. November'},
    {id: '3', title: 'Öffnungszeiten an Feiertagen', status: 'Veröffentlicht', author: 'Anna Kotowa', date: '10. November'},
    {id: '4', title: 'Pu-Erh-Tee richtig aufbrühen', status: 'Veröffentlicht', author: 'Irina Kotowa', date: '2. November'},
    {id: '5', title: 'Workshop am 23. November', status: 'Geplant', author: 'Sergej Iwanow', date: '1. November'},
  ];
  const word = (n) => n === 1 ? 'Meldung' : 'Meldungen';
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: 'Titel', list: 'title'},
    {key: 'status', label: 'Status', list: 'fact'},
    {key: 'author', label: 'Autor', list: 'supporting'},
    {key: 'date', label: 'Datum', list: 'supporting'},
  ];
  table.rows = rows;

  // Bei mindestens einer ausgewählten Zeile ersetzt die Auswahlleiste die Werkzeugleiste.
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `${ids.length} ausgewählt`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `${selected.length} ${word(selected.length)} veröffentlicht`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `Veröffentlichung für ${ids.length} ${word(ids.length)} zurückgezogen`, action: {label: 'Rückgängig', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `${ids.length} ${word(ids.length)} löschen?`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `${ids.length} ${word(ids.length)} löschen`);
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
      SF.notify({status: 'neutral', icon: 'delete', title: `${ids.length} ${word(ids.length)} gelöscht`,
        action: {label: 'Rückgängig', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
