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

  // その人物が表面を開いて入力する際、該当のフィールドがフォーカスを取得します。
  popover.addEventListener('sf-popover-opened', () => {
    field()?.focus();
  });
  // フィルターは表面が閉じたときに適用されます。
  popover.addEventListener('sf-popover-closed', () => {
    applyFilter();
  });
};

initialize();
