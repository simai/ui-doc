const demo = document.querySelector('[data-notify-demo]');
const log = demo.querySelector('[data-notify-log]');
const messages = {
  success: {status: 'success', title: '변경 사항을 저장했습니다', key: 'demo:saved'},
  error: {status: 'error', title: '결제하지 못했습니다', text: '카드 정보를 확인하세요.', action: {label: '다시 시도', onSelect: () => {}}},
};

// 메시지 표시 전에 문서에서 이벤트가 발생합니다.
// 알림 센터에서는 여기서 기록할 수 있습니다.
document.addEventListener('sf-notification', (event) => {
  log.textContent = `기록되었습니다: ${event.detail.title} (${event.detail.status}). 기록: ${SF.notifications.history().length + 1}.`;
});

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-notify]');
  if (button) SF.notify(messages[button.dataset.notify]);
});
