(async () => {
  const NEWS = [
    {id: '1', title: '가을 할인: 최대 30%', status: '게시됨', author: '안나 코토바', date: '11월 14일'},
    {id: '2', title: '푸젠산 새 우롱차', status: '초안', author: '세르게이 이바노프', date: '11월 13일'},
    {id: '3', title: '공휴일 영업시간', status: '게시됨', author: '안나 코토바', date: '11월 10일'},
    {id: '4', title: '보이차 우리는 법', status: '게시됨', author: '이리나 코토바', date: '11월 2일'},
    {id: '5', title: '체험 수업 11월 23일', status: '예약됨', author: '세르게이 이바노프', date: '11월 1일'},
  ];
  await Promise.all(['sf-view-table', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#news');
  let rows = NEWS.slice();
  let selected = [];

  table.columns = [
    {key: 'title', label: '이름', list: 'title'},
    {key: 'status', label: '상태', list: 'fact'},
    {key: 'author', label: '작성자', list: 'supporting'},
    {key: 'date', label: '날짜', list: 'supporting'},
  ];
  table.rows = rows;

  // 한 행 이상 선택하면 목록 도구 모음에 선택한 개수가 표시됩니다.
  const showSelection = (ids) => {
    selected = ids;
    $('#selection-bar').hidden = !ids.length;
    $('#list-bar').hidden = ids.length > 0;
    $('#selected-count').textContent = `${ids.length}개 선택됨`;
  };
  const clear = () => { table.clearSelection?.(); showSelection([]); };
  table.addEventListener('sf-view-table-select', (event) => showSelection(event.detail?.ids ?? []));
  $('#clear').addEventListener('click', clear);

  $('#publish').addEventListener('click', () => {
    SF.notify({status: 'success', title: `뉴스 ${selected.length}건을 게시했습니다.`});
    clear();
  });
  $('#unpublish').addEventListener('click', () => {
    const ids = selected.slice();
    SF.notify({status: 'success', title: `뉴스 ${ids.length}건의 게시를 취소했습니다.`, action: {label: '되돌리기', onSelect: () => {}}});
    clear();
  });
  $('#remove').addEventListener('click', async () => {
    const ids = selected.slice();
    const question = `뉴스 ${ids.length}건을 삭제할까요?`;
    const confirm = $('#delete-question');
    confirm.setAttribute('question', question);
    confirm.setAttribute('accept-text', `${ids.length}건 삭제`);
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
      SF.notify({status: 'neutral', icon: 'delete', title: `뉴스 ${ids.length}건을 삭제했습니다.`,
        action: {label: '실행 취소', onSelect: () => { rows = before; table.rows = rows; }}});
    }, {once: true});
  });
})();
