// ページは提出時にフォームを検証します。正しくないフィールドは無効になり、そのフィールドのメッセージが表示されます。ユーザーが誤りを修正してフィールドを離すと、ページはそのエラーを削除します。
const MESSAGES = {
  name: '名前と苗字を入力してください',
  email: '完全に目的のアドレスを入力してください。たとえば ivanov@company.ru',
};

const check = (field) => {
  const input = field.getInputElement();
  const valid = input ? input.checkValidity() : true;
  field.toggleAttribute('invalid', !valid);
  field.setAttribute('error-message', valid ? '' : (MESSAGES[field.getAttribute('name')] ?? '値を確認してください'));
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
  // 例のフレームはフォームを送信しない可能性があるため、ボタンはフィールドを検証し、フォームが送信される内容をログに記録します。
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    const valid = fields.map(check).every(Boolean);
    docara.example.log('FormData', valid ? Object.fromEntries(new FormData(form)) : {valid: false});
    if (!valid) fields.find((field) => field.hasAttribute('invalid'))?.focus();
  });
};

initialize();
