const demo = document.querySelector('[data-notify-demo]');
const log = demo.querySelector('[data-notify-log]');
const messages = {
  success: {status: 'success', title: '更改已保存', key: 'demo:saved'},
  error: {status: 'error', title: '支付失败', text: '请检查银行卡信息。', action: {label: '重试', onSelect: () => {}}},
};

// 通知显示前，document 会收到事件。通知中心可以在此记录消息。
SF.language.register('html', 'zh-Hans', {region: '页面通知', close: '关闭消息'});
const statusLabels = {success: '成功', error: '错误'};
document.addEventListener('sf-notification', (event) => {
  log.textContent = `已记录：${event.detail.title}（${statusLabels[event.detail.status] || event.detail.status}）。历史记录共 ${SF.notifications.history().length + 1} 条。`;
});

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-notify]');
  if (button) SF.notify(messages[button.dataset.notify]);
});
