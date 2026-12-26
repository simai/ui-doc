(async () => {
  const NEWS = [
    {id: '1', title: 'Venda: até 30% de desconto', status: 'Publicado', author: 'Ana Costa', date: '14 de novembro'},
    {id: '2', title: 'Novos oolongs de Fujian', status: 'Rascunho', author: 'Sergey Ivanov', date: '13 de novembro'},
    {id: '3', title: 'Horário de abertura', status: 'Publicado', author: 'Ana Costa', date: '10 de novembro'},
    {id: '4', title: 'Como preparar pu-erh', status: 'Publicado', author: 'Irina Kotova', date: '2 de novembro'},
    {id: '5', title: 'Workshop 23 de novembro', status: 'Agendado', author: 'Sergey Ivanov', date: '1 de novembro'},
  ];
  const word = (n) => n === 1 ? 'artigo' : 'artigos';
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: 'Título', list: 'title'},
    {key: 'status', label: 'Status', list: 'fact'},
    {key: 'author', label: 'Autor', list: 'supporting'},
    {key: 'date', label: 'Data', list: 'supporting'},
  ];
  table.rows = rows;

  // Quando pelo menos uma linha é selecionada, a barra de ferramentas acima da lista muda para “N selecionado”.
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `${ids.length} ${ids.length === 1 ? 'selecionado' : 'selecionados'}`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `Publicado: ${selected.length} ${word(selected.length)}`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `Não publicado: ${ids.length} ${word(ids.length)}`, action: {label: 'Restaurar', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `Excluir ${ids.length} ${word(ids.length)}?`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `Excluir ${ids.length} ${word(ids.length)}`);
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
      SF.notify({status: 'neutral', icon: 'delete', title: `Apagado ${ids.length} ${word(ids.length)}`,
        action: {label: 'Desfazer', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
