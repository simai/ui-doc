(async () => {
  const NEWS = [
    {id: '1', title: '秋季促销：低至七折', status: '已发布', author: '林安', date: '11 月 14 日'},
    {id: '2', title: '福建乌龙茶新品上市', status: '草稿', author: '陈明', date: '11 月 13 日'},
    {id: '3', title: '假期营业时间', status: '已发布', author: '林安', date: '11 月 10 日'},
    {id: '4', title: '普洱茶冲泡指南', status: '已发布', author: '林悦', date: '11 月 2 日'},
    {id: '5', title: '11 月 23 日茶艺课', status: '定时发布', author: '陈明', date: '11 月 1 日'},
  ];
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: '标题', list: 'title'},
    {key: 'status', label: '状态', list: 'fact'},
    {key: 'author', label: '作者', list: 'supporting'},
    {key: 'date', label: '日期', list: 'supporting'},
  ];
  table.rows = rows;

  // 选中任意行后，用选择操作栏替换列表上方的工具栏。
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `已选择 ${ids.length} 项`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `已发布 ${selected.length} 条新闻`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `已取消发布 ${ids.length} 条新闻`, action: {label: '恢复', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `删除 ${ids.length} 条新闻吗？`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `删除 ${ids.length} 条新闻`);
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
      SF.notify({status: 'neutral', icon: 'delete', title: `已删除 ${ids.length} 条新闻`,
        action: {label: '撤销', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
