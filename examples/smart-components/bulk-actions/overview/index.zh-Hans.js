const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions', 'checkbox']);
  const bar = document.querySelector('#bulk-bar');
  const list = document.querySelector('#bulk-orders');
  let archived = [];

  bar.actions = [
    {id: 'paid', text: '标记为已付款', icon: 'payments', 'done-text': '已标记'},
    {id: 'export', text: '导出', icon: 'download', 'done-text': '已导出'},
    {id: 'archive', text: '归档', icon: 'archive', undo: true},
    {id: 'delete', text: '删除', icon: 'delete', status: 'danger', 'done-text': '已删除'},
  ];

  // 列表维护选中项；每次变更时都更新 count。
  const boxes = () => [...list.querySelectorAll('sf-checkbox')];
  const selected = () => boxes().filter((box) => box.checked);
  const update = () => {
    bar.count = selected().length;
    bar.pageCount = boxes().length;
  };
  list.addEventListener('change', update);

  // 操作栏发出请求，危险操作会再次确认；实际操作由列表执行。
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id} = event.detail;
    const rows = selected().map((box) => box.closest('li'));
    if (id === 'archive') archived = rows;
    if (id === 'archive' || id === 'delete') rows.forEach((row) => row.remove());
    else selected().forEach((box) => { box.checked = false; });
    bar.result({id, ok: rows.length, failed: []});
    update();
  });

  // 在可撤销操作的通知中点击“撤销”后，列表恢复相应的行。
  bar.addEventListener('sf-bulk-actions-undo', () => {
    archived.forEach((row) => { row.querySelector('sf-checkbox').checked = false; });
    const order = (row) => Number(row.querySelector('sf-checkbox').dataset.id);
    list.append(...[...list.children, ...archived].sort((a, b) => order(a) - order(b)));
    archived = [];
    update();
  });

  // 点击关闭或按 Escape 时，列表清除选择。
  bar.addEventListener('sf-bulk-actions-clear', () => {
    boxes().forEach((box) => { box.checked = false; });
    update();
  });
};

start();
