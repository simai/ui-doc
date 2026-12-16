// يعرض النموذج نسخة من نموذج الفتحة ، بحيث يجلس المستمعان على المستند ويأخذان الحقل من الحدث: يصلان إلى أي نسخة تظهر. SF.Input.setState يعمل على تلك النسخة كما هو الحال في أي حقل آخر.
const HINT = 'الدعوة ستذهب إلى هذا العنوان';

const checkEmail = (input) => {
  let message = '';
  if (input.validity.valueMissing) message = 'أدخل عنوان البريد الإلكتروني';
  else if (input.validity.typeMismatch) message = 'استخدم عنوان مثل name@example.com';

  SF.Input.setState(input, message
    ? { invalid: true, errorMessage: message }
    : { invalid: false, errorMessage: HINT });
  return !message;
};

// عند ترك الحقل يتحقق منه بمجرد كتابة شيء ما ، أو عندما يظهر بالفعل خطأ ، لذلك لا يتم توبيخ الشخص الذي فتح النافذة فقط.
document.addEventListener('focusout', (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !input.closest('[data-modal-form="invite"]')) return;
  if (!input.value && !input.classList.contains('error')) return;
  checkEmail(input);
});

const invite = (form) => {
  const input = form.elements.email;
  if (!checkEmail(input)) {
    input.focus();
    return;
  }

  document.querySelector('#smart-modal-validation-result').textContent =
    `أرسلت الدعوة إلى ${input.value}`;
  form.reset();
  SF.Input.setState(input, { invalid: false, errorMessage: HINT });
  // close() يعيد focus إلى الزر الذي فتح النافذة.
  document.querySelector('sf-modal[modal-id="smart-modal-validation"]').close();
};

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[type="submit"]');
  if (!button?.form?.matches('[data-modal-form="invite"]')) return;
  event.preventDefault();
  invite(button.form);
});

document.addEventListener('submit', (event) => {
  if (!event.target.matches('[data-modal-form="invite"]')) return;
  event.preventDefault();
  invite(event.target);
});
