// تبقى الرسالة حيث هي: الصفحة تقوم بالإجراء. يتم تذكر الإغلاق في الذاكرة هنا ؛ سيحتفظ الموقع به للشخص.
const dismissed = new Set();
const saveDismissed = (key) => dismissed.add(key);

const initialize = async () => {
  await customElements.whenDefined('sf-alert');
  const alert = document.querySelector('#alert-actions');
  const state = document.querySelector('#alert-actions-state');
  if (!alert || alert.dataset.exampleReady === 'true') return;
  alert.dataset.exampleReady = 'true';

  const openAddressForm = () => { state.textContent = 'ستفتح الصفحة نموذج العنوان.'; };
  alert.onAction((action) => {
    if (action === 'edit-address') openAddressForm();
  });
  alert.onClose(() => {
    saveDismissed('delivery-warning');
    state.textContent = `تم رفض الرسالة وحفظ التفضيل: ${[...dismissed].join(', ')}`;
  });
};

initialize();
