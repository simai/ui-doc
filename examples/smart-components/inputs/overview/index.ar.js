// الصفحة تتحقق من النموذج الموجود في submit: الحقل الذي لا يمر يصبح غير صالح ورسالته؛ بمجرد تصحيح الشخص له وتركه الحقل، تزيل الصفحة الخطأ مرة أخرى.
const MESSAGES = {
  name: 'أدخل اسمك الكامل',
  email: 'أدخل عنوان بريد إلكتروني كامل، مثل ivanov@company.ru',
};

const check = (field) => {
  const input = field.getInputElement();
  const valid = input ? input.checkValidity() : true;
  field.toggleAttribute('invalid', !valid);
  field.setAttribute('error-message', valid ? '' : (MESSAGES[field.getAttribute('name')] ?? 'تحقق من القيمة'));
  return valid;
};

const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const form = document.querySelector('#inputs-signup');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const fields = [...form.querySelectorAll('sf-input')];
  form.addEventListener('change', (event) => {
    const field = event.target.closest('sf-input');
    if (!field) return;
    docara.example.log('change', {name: field.getAttribute('name'), value: field.value});
    if (field.hasAttribute('invalid')) check(field);
  });
  // قد لا يكون الإطار المثال submit نموذجًا ، لذلك يقوم الزر بفحص الحقول وتسجيل ما سيرسله النموذج.
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    const valid = fields.map(check).every(Boolean);
    docara.example.log('FormData', valid ? Object.fromEntries(new FormData(form)) : {valid: false});
    if (!valid) fields.find((field) => field.hasAttribute('invalid'))?.focus();
  });
};

initialize();
