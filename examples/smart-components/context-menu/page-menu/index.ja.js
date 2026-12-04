// 1行ごとに1つのメニュー：«⋯» はボタンで開き、右ボタンはマウスポインタで表示されます。SF.menu.open は選択された行または null を返します。
document.querySelectorAll('[data-context-menu-demo="page-menu"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const result = demo.querySelector('[data-menu-result]');
  const entries = [
    {id: 'open', text: '開く', icon: 'open_in_new'},
    {id: 'rename', text: '名前を変更する', icon: 'edit'},
    {type: 'separator'},
    {id: 'delete', text: '削除', icon: 'delete', danger: true},
  ];
  const report = (row, choice) => {
    result.textContent = choice
      ? `${row.dataset.file}: 選択されました «${choice.entry?.text ?? choice.id}».`
      : `${row.dataset.file}: メニューは選択なしで閉じられています.`;
  };
  demo.querySelectorAll('[data-row-menu]').forEach((button) => {
    const row = button.closest('li');
    button.addEventListener('click', async () => {
      const choice = await globalThis.SF?.menu?.open({anchor: button, entries, label: `ファイルに関する操作 ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
  demo.querySelectorAll('li').forEach((row) => {
    row.addEventListener('contextmenu', async (event) => {
      event.preventDefault();
      const choice = await globalThis.SF?.menu?.open({x: event.clientX, y: event.clientY, entries, label: `ファイルに関する操作 ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
});
