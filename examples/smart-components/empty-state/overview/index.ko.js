const failed = document.querySelector('#empty-state-error');
const log = document.querySelector('#empty-state-log');
failed?.addEventListener('sf-empty-state-action', (event) => {
  if (event.detail.id === 'retry') log.textContent = '애플리케이션에서 다시 불러오는 중';
});
