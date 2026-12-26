(async () => {
  const NEWS = [
    {id: '1', title: 'Soldes d’automne : jusqu’à 30 %', status: 'Publié', author: 'Anna Kotova', date: '14 novembre'},
    {id: '2', title: 'Nouveaux thés oolong du Fujian', status: 'Brouillon', author: 'Sergueï Ivanov', date: '13 novembre'},
    {id: '3', title: 'Horaires des jours fériés', status: 'Publié', author: 'Anna Kotova', date: '10 novembre'},
    {id: '4', title: 'Comment préparer un thé pu-erh', status: 'Publié', author: 'Irina Kotova', date: '2 novembre'},
    {id: '5', title: 'Atelier 23 novembre', status: 'Programmé', author: 'Sergueï Ivanov', date: '1 novembre'},
  ];
  const word = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'actualité' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'Nouvelles' : 'Nouvelles');
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: 'Nom', list: 'title'},
    {key: 'status', label: 'État', list: 'fact'},
    {key: 'author', label: 'Auteur', list: 'supporting'},
    {key: 'date', label: 'Date', list: 'supporting'},
  ];
  table.rows = rows;

  // Dès qu’une ligne est sélectionnée, remplacez les outils de la liste par la barre « Sélection N ».
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `Sélection ${ids.length}`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `Publié: ${selected.length} ${word(selected.length)}`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `Retiré de la publication.: ${ids.length} ${word(ids.length)}`, action: {label: 'Rétablir', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `Supprimer ${ids.length} ${word(ids.length)}?`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `Supprimer ${ids.length} ${word(ids.length)}`);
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
      SF.notify({status: 'neutral', icon: 'delete', title: `Éléments supprimés ${ids.length} ${word(ids.length)}`,
        action: {label: 'Annuler', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
