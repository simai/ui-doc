const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-all');
  const said = document.querySelector('#bulk-all-said');

  // scope 指示操作作用于本页选中的行，还是所有符合筛选条件的记录。
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id, scope, count} = event.detail;
    said.textContent = `操作 ${bar.actions.find(action => action.id === id)?.text ?? id}：${scope === 'all' ? '所有符合筛选条件的记录' : '本页所选记录'}，共 ${count} 条。`;
    bar.result({id, ok: count, failed: []});
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // 示例保留本页的选中状态。
  });
};

start();
