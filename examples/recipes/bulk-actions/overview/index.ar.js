(async () => {
  const NEWS = [
    {id: '1', title: 'تخفيضات الخريف: خصم يصل إلى 30 %', status: 'منشور', author: 'ليلى منصور', date: '14 نوفمبر'},
    {id: '2', title: 'شاي أولونغ جديد من فوجيان', status: 'مسودة', author: 'سامي حسن', date: '13 نوفمبر'},
    {id: '3', title: 'ساعات العمل خلال العطلات', status: 'منشور', author: 'ليلى منصور', date: '10 نوفمبر'},
    {id: '4', title: 'طريقة تحضير شاي بو إر', status: 'منشور', author: 'مريم منصور', date: '2 نوفمبر'},
    {id: '5', title: 'ورشة عمل 23 نوفمبر', status: 'مجدول', author: 'سامي حسن', date: '1 نوفمبر'},
  ];
  const word = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'خبر' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'أخبار' : 'أخبار');
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: 'الاسم', list: 'title'},
    {key: 'status', label: 'الحالة', list: 'fact'},
    {key: 'author', label: 'الكاتب', list: 'supporting'},
    {key: 'date', label: 'التاريخ', list: 'supporting'},
  ];
  table.rows = rows;

  // عند تحديد صف واحد على الأقل يُستبدل شريط الأدوات بصف «العناصر المحددة N».
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `العناصر المحددة ${ids.length}`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `منشور: ${selected.length} ${word(selected.length)}`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `أُلغي النشر: ${ids.length} ${word(ids.length)}`, action: {label: 'تراجع', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `حذف ${ids.length} ${word(ids.length)}?`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `حذف ${ids.length} ${word(ids.length)}`);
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
      SF.notify({status: 'neutral', icon: 'delete', title: `حُذف ${ids.length} ${word(ids.length)}`,
        action: {label: 'إلغاء', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
