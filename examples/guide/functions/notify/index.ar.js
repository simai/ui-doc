const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// يعرض SF.notify ثلاث حالات، ويُعلن عن كل رسالة أولًا عبر sf-notification.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-notification', (event) => log('sf-notification', event.detail));
  document.getElementById('notify-success').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'حُفظت التغييرات', text: 'يمكن لجميع الأعضاء رؤيتها.', source: 'example'});
  });
  document.getElementById('notify-error').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'تعذّر الإرسال', text: 'تحقّق من اتصالك وحاول مجددًا.', source: 'example'});
  });
  document.getElementById('notify-action').addEventListener('click', () => {
    SF.notify({
      status: 'info',
      title: 'نُقل السجلّ إلى الأرشيف',
      action: {label: 'تراجع', onSelect: (record) => log('action', {id: record.id, label: 'تراجع'})},
      duration: 0,
      source: 'example',
    });
  });
};

start();
