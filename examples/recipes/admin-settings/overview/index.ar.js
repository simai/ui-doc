// تجمع صفحة الإدارة إعدادات قسم واحد في sf-form. يوضح النموذج مصدر كل قيمة وما إذا كانت مقفلة على مستوى أعلى، ويتيح استعادة القيمة العامة. ينتظر زر الحفظ رد الخادم ثم يظهر وقت الحفظ، وينبّه النموذج عند مغادرته بتغييرات غير محفوظة.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// اطلب التأكيد قبل حفظ قيمة حساسة واشرح أثرها (C159، البندان 1 و4).
const askDanger = async () => {
  const box = document.createElement('div');
  box.innerHTML = `<sf-modal size="question" heading="هل تريد حفظ هذا التغيير الحساس?"><div slot="content">
    <sf-confirm appearance="window" status="danger" question="هل تريد حفظ هذا التغيير الحساس?"
      consequence="سيُفعَّل وضع الصيانة وسيرى الزوار رسالة «الموقع قيد الصيانة»." accept-text="حفظ" decline-text="إلغاء"></sf-confirm></div></sf-modal>`;
  document.body.append(box);
  const modal = box.firstElementChild;
  // احتفظ بالمرجع قبل استدعاء open() لأن النافذة تنقل محتواها إلى نهاية الصفحة.
  const confirm = modal.querySelector('sf-confirm');
  await window.SF.whenDefined(['modal', 'confirm']);
  modal.open();
  const accepted = await new Promise((resolve) => {
    confirm.addEventListener('sf-confirm-answer', (event) => resolve(Boolean(event.detail?.accepted)), {once: true});
    modal.addEventListener('sf-modal-close', () => resolve(false), {once: true});
  });
  modal.close();
  setTimeout(() => box.remove(), 400);
  return accepted;
};

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form', 'alert-bar', 'modal', 'confirm-change']);
  const form = document.querySelector('#admin-settings-form');
  const bar = document.querySelector('#admin-settings-bar');
  const publish = document.querySelector('#admin-settings-publish');
  const change = document.querySelector('#admin-settings-change');

  // تتولى الصفحة تنفيذ الحفظ عند الضغط على «حفظ»، ويظل النموذج مشغولًا حتى يصل الرد.
  form.addEventListener('sf-form-submit', async (event) => {
    event.preventDefault();
    const value = event.detail.value;
    if (value.maint === true && !(await askDanger())) return;
    form.busy = true;
    await sleep(700);
    form.saved();
    docara.example.log('saved', {value, inherited: event.detail.inherited});
  });
  form.addEventListener('sf-form-reset-field', (event) => docara.example.log('reset-field', event.detail));
  form.addEventListener('sf-form-leave', (event) => docara.example.log('leave', event.detail));

  // تفتح المعاينة مقارنة بين القيمة الحالية والجديدة، وينفّذ زر «نشر» عملية النشر.
  const done = () => { bar.items = []; docara.example.log('published', {}); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => {
    if (event.detail?.id !== 'publish') return;
    event.preventDefault();
    publish.open();
  });
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'publish') done();
  });
  change.addEventListener('sf-confirm-change-answer', async (event) => {
    if (!event.detail?.accepted) { publish.close(); return; }
    await sleep(500);
    change.setAttribute('state', 'accepted');
    publish.close();
    done();
  });
};

start();
