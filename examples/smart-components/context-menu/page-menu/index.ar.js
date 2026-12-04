// قائمة واحدة لكل صف:  —  يفتحه على الزر ، الزر الأيمن في المؤشر. SF.menu.open يجيب مع الصف المختار أو null.
document.querySelectorAll('[data-context-menu-demo="page-menu"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const result = demo.querySelector('[data-menu-result]');
  const entries = [
    {id: 'open', text: 'فتح', icon: 'open_in_new'},
    {id: 'rename', text: 'إعادة تسمية', icon: 'edit'},
    {type: 'separator'},
    {id: 'delete', text: 'حذف', icon: 'delete', danger: true},
  ];
  const report = (row, choice) => {
    result.textContent = choice
      ? `${row.dataset.file}: مختارات «${choice.entry?.text ?? choice.id}».`
      : `${row.dataset.file}: القائمة مغلقة دون تحديد.`;
  };
  demo.querySelectorAll('[data-row-menu]').forEach((button) => {
    const row = button.closest('li');
    button.addEventListener('click', async () => {
      const choice = await globalThis.SF?.menu?.open({anchor: button, entries, label: `إجراءات الملف ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
  demo.querySelectorAll('li').forEach((row) => {
    row.addEventListener('contextmenu', async (event) => {
      event.preventDefault();
      const choice = await globalThis.SF?.menu?.open({x: event.clientX, y: event.clientY, entries, label: `إجراءات الملف ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
});
