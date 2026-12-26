const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-all');
  const said = document.querySelector('#bulk-all-said');

  // scope يقول ما يذهب العمل إلى: الصفوف على الشاشة أو كل شيء تحت المرشح.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id, scope, count} = event.detail;
    said.textContent = `الإجراء ${bar.actions.find(action => action.id === id)?.text ?? id}: ${scope === 'all' ? 'الكل يطابق الفلتر' : 'محدد في هذه الصفحة'}, ${count}.`;
    bar.result({id, ok: count, failed: []});
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // يحتفظ المثال بتحديد سجلات الصفحة الحالية
  });
};

start();
