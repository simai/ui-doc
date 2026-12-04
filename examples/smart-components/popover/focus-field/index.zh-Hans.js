const rows = [...document.querySelectorAll('#popover-focus-list li')];

const initialize = async () => {
  await customElements.whenDefined('sf-popover');
  const popover = document.querySelector('#popover-focus-field');
  if (!popover || popover.dataset.exampleReady === 'true') return;
  popover.dataset.exampleReady = 'true';
  const field = () => popover.querySelector('[slot="content"] input');

  const applyFilter = () => {
    const query = (field()?.value ?? '').trim().toLowerCase();
    rows.forEach((row) => { row.hidden = Boolean(query) && !row.textContent.toLowerCase().includes(query); });
  };

  // 打开弹出面板后聚焦字段，便于直接输入。
  popover.addEventListener('sf-popover-opened', () => {
    field()?.focus();
  });
  // 关闭弹出面板时应用筛选条件。
  popover.addEventListener('sf-popover-closed', () => {
    applyFilter();
  });
};

initialize();
