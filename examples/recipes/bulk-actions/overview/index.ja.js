(async () => {
  const NEWS = [
    {id: '1', title: '秋の売り上げ:割引 30 %', status: '公開されました', author: 'アンナ・コトー', date: '14 11月'},
    {id: '2', title: '福建産の新茶ウーロン', status: '下書き', author: '佐藤 健', date: '13 11月'},
    {id: '3', title: '連休中の営業時間', status: '公開されました', author: 'アンナ・コトー', date: '10 11月'},
    {id: '4', title: 'プーアル茶のおいしい淹れ方', status: '公開されました', author: '高橋 由美', date: '2 11月'},
    {id: '5', title: 'ワークショップ 23 11月', status: '公開予約済み', author: '佐藤 健', date: '1 11月'},
  ];
  const word = (n) => (n % 10 === 1 && n % 100 !== 11 ? '件のニュース' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? '件のニュース' : 'ニュース');
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: '名前', list: 'title'},
    {key: 'status', label: 'ステータス', list: 'fact'},
    {key: 'author', label: '著者', list: 'supporting'},
    {key: 'date', label: '日付', list: 'supporting'},
  ];
  table.rows = rows;

  // 選択された少なくとも1つの行 – リストの上部のパネルが、「選択: N」という行に変わります。
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `選ばれた ${ids.length}`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `公開されました: ${selected.length} ${word(selected.length)}`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `出版物から削除: ${ids.length} ${word(ids.length)}`, action: {label: '返す', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `削除 ${ids.length} ${word(ids.length)}?`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `削除 ${ids.length} ${word(ids.length)}`);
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
      SF.notify({status: 'neutral', icon: 'delete', title: `遠く ${ids.length} ${word(ids.length)}`,
        action: {label: 'キャンセルする', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
