// 所有行共用一个菜单。“⋯”从按钮处打开，右键从指针处打开。SF.menu.open 返回所选行或 null。
document.querySelectorAll('[data-context-menu-demo="page-menu"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const result = demo.querySelector('[data-menu-result]');
  const entries = [
    {id: 'open', text: '打开', icon: 'open_in_new'},
    {id: 'rename', text: '重命名', icon: 'edit'},
    {type: 'separator'},
    {id: 'delete', text: '删除', icon: 'delete', danger: true},
  ];
  const report = (row, choice) => {
    result.textContent = choice
      ? `${row.dataset.file}：已选择“${choice.entry?.text ?? choice.id}”。`
      : `${row.dataset.file}：菜单已关闭，未选择任何操作。`;
  };
  demo.querySelectorAll('[data-row-menu]').forEach((button) => {
    const row = button.closest('li');
    button.addEventListener('click', async () => {
      const choice = await globalThis.SF?.menu?.open({anchor: button, entries, label: `文件 ${row.dataset.file} 的操作`, returnTo: row});
      report(row, choice);
    });
  });
  demo.querySelectorAll('li').forEach((row) => {
    row.addEventListener('contextmenu', async (event) => {
      event.preventDefault();
      const choice = await globalThis.SF?.menu?.open({x: event.clientX, y: event.clientY, entries, label: `文件 ${row.dataset.file} 的操作`, returnTo: row});
      report(row, choice);
    });
  });
});
