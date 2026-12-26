const demo = document.querySelector('[data-notify-demo]');
const log = demo.querySelector('[data-notify-log]');
const messages = {
  success: {status: 'success', title: '変更を保存しました', key: 'demo:saved'},
  error: {status: 'error', title: '決済できませんでした', text: 'カード情報をご確認ください。', action: {label: '再試行', onSelect: () => {}}},
};

// メッセージの表示前に document に通知されます。通知センターを実装する場合はここで記録します。
document.addEventListener('sf-notification', (event) => {
  log.textContent = `記録：${event.detail.title}（${event.detail.status}）。履歴は ${SF.notifications.history().length + 1} 件です。`;
});

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-notify]');
  if (button) SF.notify(messages[button.dataset.notify]);
});
