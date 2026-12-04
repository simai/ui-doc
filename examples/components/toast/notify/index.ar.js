const demo = document.querySelector('[data-notify-demo]');
const log = demo.querySelector('[data-notify-log]');
const messages = {
  success: {status: 'success', title: 'حُفظت التغييرات', key: 'demo:saved'},
  error: {status: 'error', title: 'تعذّر الدفع', text: 'تحقّق من بيانات بطاقتك.', action: {label: 'أعِد المحاولة', onSelect: () => {}}},
};

// تُعلَن الرسالة على document قبل عرضها، ويمكن لمركز الإشعارات تسجيلها هنا.
document.addEventListener('sf-notification', (event) => {
  log.textContent = `سُجّل الإشعار: ${event.detail.title} (${event.detail.status}). عدد الإشعارات في السجلّ: ${SF.notifications.history().length + 1}.`;
});

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-notify]');
  if (button) SF.notify(messages[button.dataset.notify]);
});
