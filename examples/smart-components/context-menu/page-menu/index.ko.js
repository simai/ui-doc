// 행마다 같은 메뉴를 사용합니다. ⋯는 버튼 옆, 오른쪽 클릭은 포인터 위치에서 엽니다. SF.menu.open은 선택한 행 또는 null을 반환합니다.
document.querySelectorAll('[data-context-menu-demo="page-menu"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const result = demo.querySelector('[data-menu-result]');
  const entries = [
    {id: 'open', text: '열기', icon: 'open_in_new'},
    {id: 'rename', text: '이름 바꾸기', icon: 'edit'},
    {type: 'separator'},
    {id: 'delete', text: '삭제', icon: 'delete', danger: true},
  ];
  const report = (row, choice) => {
    result.textContent = choice
      ? `${row.dataset.file}: 선택됨 ${choice.entry?.text ?? choice.id}.`
      : `${row.dataset.file}: 메뉴가 닫혀 있으며, 선택 사항이 없습니다..`;
  };
  demo.querySelectorAll('[data-row-menu]').forEach((button) => {
    const row = button.closest('li');
    button.addEventListener('click', async () => {
      const choice = await globalThis.SF?.menu?.open({anchor: button, entries, label: `파일 작업 ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
  demo.querySelectorAll('li').forEach((row) => {
    row.addEventListener('contextmenu', async (event) => {
      event.preventDefault();
      const choice = await globalThis.SF?.menu?.open({x: event.clientX, y: event.clientY, entries, label: `파일 작업 ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
});
