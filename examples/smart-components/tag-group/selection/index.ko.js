const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const chosen = document.querySelector('#tag-group-chosen');
  const show = document.querySelector('#tag-group-show');
  const status = document.querySelector('#tag-group-status');
  const say = () => {
    const many = status.selectedIds ?? [];
    chosen.textContent = `표시: ${show.selected || '없음'}. 상태: ${many.length ? many.join(', ') : '전체'}.`;
  };

  // 그룹은 선택한 ID 목록, 누른 태그 및 새 선택 상태를 제공합니다.
  for (const group of [show, status]) {
    group.addEventListener('sf-tag-group-select', say);
  }
  say();
};

start();
