const form = document.querySelector('#signup-form');
const messages = {
  name: 'أدخل اسمك',
  email: 'أدخل عنوان بريد إلكتروني كاملًا، مثل name@example.com',
  password: 'يجب أن تتكوّن كلمة المرور من ثمانية أحرف على الأقل',
};

const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', () => {
  const fields = [...form.querySelectorAll('.sf-input input')];
  const hintOf = (input) => {
    const field = input.closest('.sf-input');
    return field.dataset.hint ?? field.querySelector('.sf-input-hint-text-wrap')?.textContent ?? '';
  };
  const hints = new Map(fields.map((input) => [input, hintOf(input)]));

  const check = (input) => {
    const valid = input.checkValidity();
    SF.Input.setState(input, valid
      ? {invalid: false, errorMessage: hints.get(input)}
      : {invalid: true, errorMessage: messages[input.name]});
    return valid;
  };

  fields.forEach((input) => input.addEventListener('blur', () => check(input)));

  form.addEventListener('submit', (event) => {
    const invalid = fields.filter((input) => !check(input));
    // يعرض هذا المثال ما سيُرسَل من دون إرسال النموذج فعليًا.
    event.preventDefault();
    const result = form.querySelector('#signup-result');
    if (invalid.length) {
      result.textContent = '';
      invalid[0].focus();
      return;
    }
    result.textContent = `جميع الحقول صحيحة. عنوان البريد الإلكتروني الذي سيُرسَل في النموذج هو ⁨${form.elements.email.value}⁩.`;
  });
}));

// يمنع إطار العرض إرسال النموذج، لذلك نطلق حدث الإرسال عند الضغط على الزر.
// في الموقع الفعلي يتولّى المتصفح هذه الخطوة.
form.querySelector('[type="submit"]').addEventListener('click', (event) => {
  event.preventDefault();
  form.dispatchEvent(new Event('submit', {cancelable: true}));
});
