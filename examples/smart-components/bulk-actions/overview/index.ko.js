const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions', 'checkbox']);
  const bar = document.querySelector('#bulk-bar');
  const list = document.querySelector('#bulk-orders');
  let archived = [];

  bar.actions = [
    {id: 'paid', text: '결제 완료로 표시', icon: 'payments', 'done-text': '표시 완료'},
    {id: 'export', text: '내보내기', icon: 'download', 'done-text': '내보내기 완료'},
    {id: 'archive', text: '보관', icon: 'archive', undo: true},
    {id: 'delete', text: '삭제', icon: 'delete', status: 'danger', 'done-text': '삭제 완료'},
  ];

  // 목록이 선택 상태를 관리하고 선택이 바뀔 때마다 count를 기록합니다.
  const boxes = () => [...list.querySelectorAll('sf-checkbox')];
  const selected = () => boxes().filter((box) => box.checked);
  const update = () => {
    bar.count = selected().length;
    bar.pageCount = boxes().length;
  };
  list.addEventListener('change', update);

  // 작업 막대가 확인을 요청하고 위험한 작업은 다시 확인합니다. 실제 작업은 목록이 실행합니다.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id} = event.detail;
    const rows = selected().map((box) => box.closest('li'));
    if (id === 'archive') archived = rows;
    if (id === 'archive' || id === 'delete') rows.forEach((row) => row.remove());
    else selected().forEach((box) => { box.checked = false; });
    bar.result({id, ok: rows.length, failed: []});
    update();
  });

  // 취소 in the notice of a reversible action: the list puts the rows back.
  bar.addEventListener('sf-bulk-actions-undo', () => {
    archived.forEach((row) => { row.querySelector('sf-checkbox').checked = false; });
    const order = (row) => Number(row.querySelector('sf-checkbox').dataset.id);
    list.append(...[...list.children, ...archived].sort((a, b) => order(a) - order(b)));
    archived = [];
    update();
  });

  // × 또는 Escape를 누르면 목록에서 선택을 해제합니다.
  bar.addEventListener('sf-bulk-actions-clear', () => {
    boxes().forEach((box) => { box.checked = false; });
    update();
  });
};

start();
