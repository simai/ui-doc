// عند الحذف النهائي اعرض العواقب في نافذة هادئة، واجعل عبارة التأكيد في سطر مستقل واطلب كتابة الاسم. يبقى زر الحذف الأحمر ممتلئًا؛ وإذا ضُغط مبكرًا ينتقل التركيز إلى الحقل وتظهر إرشادات التأكيد.
const NAME = 'shop-example';

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches('[data-final-form]')) return;
  event.preventDefault();
  const field = form.querySelector('sf-input[name="confirm"]');
  if (String(field.value ?? '').trim() !== NAME) {
    field.setAttribute('invalid', '');
    field.focus();
    docara.example.log('invalid', {typed: String(field.value ?? '')});
    return;
  }
  document.querySelector('sf-modal[modal-id="final-modal"]').close();
  document.querySelector('#final-result').textContent = `الموقع ${NAME} حُذف.`;
  docara.example.log('deleted', {site: NAME});
});

document.addEventListener('input', (event) => {
  const field = event.target.closest?.('sf-input[name="confirm"]');
  if (field && String(field.value ?? '').trim() === NAME) field.removeAttribute('invalid');
});
