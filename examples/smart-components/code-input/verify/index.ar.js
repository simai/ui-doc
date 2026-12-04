// الصفحة تتحقق من الكود، كما يفعل التطبيق: الحقل يقول فقط أن الكود كامل. الرمز الخاطئ يشير إلى الحقل غير صالح، التعديل الجديد يزيله.
const initializeVerifyExample = async () => {
  await customElements.whenDefined('sf-input-code');
  const code = document.getElementById('verify-code');
  const status = document.getElementById('verify-status');
  if (!code || code.dataset.exampleReady === 'true') return;
  code.dataset.exampleReady = 'true';
  code.addEventListener('input', () => {
    if (code.hasAttribute('invalid')) {
      code.removeAttribute('invalid');
      code.removeAttribute('error-message');
    }
  });
  code.addEventListener('sf-input-code-completed', (event) => {
    status.textContent = 'جارٍ التحقّق من الرمز…';
    setTimeout(() => {
      const ok = event.detail.value === '246810';
      code.toggleAttribute('invalid', !ok);
      if (ok) {
        code.removeAttribute('error-message');
        status.textContent = 'الرمز صحيح. تمّ تسجيل الدخول.';
      } else {
        code.setAttribute('error-message', 'الرمز غير صحيح. راجع الرسالة وأعِد الإدخال.');
        status.textContent = 'الرمز غير صحيح.';
      }
    }, 600);
  });
};

initializeVerifyExample();
