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

  // 입력하려고 연 팝오버이므로 입력 필드로 포커스를 옮깁니다.
  popover.addEventListener('sf-popover-opened', () => {
    field()?.focus();
  });
  // 팝오버를 닫을 때 필터를 적용합니다.
  popover.addEventListener('sf-popover-closed', () => {
    applyFilter();
  });
};

initialize();
