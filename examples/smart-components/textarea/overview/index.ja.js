// ページは提出時にリクエストを検証し、テキストを正しく編集してフィールドを離すとエラーを削除します。
const MESSAGES = {
  subject: 'テーマを書きます。これで呼び出しを検索できます。',
  details: '何が起こったか、少なくとも以下のように説明してください。 20 シンボルで',
};

const check = (field) => {
  const native = field.querySelector('input, textarea');
  const valid = native ? native.checkValidity() : true;
  field.toggleAttribute('invalid', !valid);
  field.setAttribute('error-message', valid ? '' : MESSAGES[field.getAttribute('name')]);
  return valid;
};

const initialize = async () => {
  await Promise.all([customElements.whenDefined('sf-input'), customElements.whenDefined('sf-input-textarea')]);
  const form = document.querySelector('#textarea-support');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const fields = [...form.querySelectorAll('sf-input, sf-input-textarea')];
  form.addEventListener('change', (event) => {
    const field = event.target.closest('sf-input, sf-input-textarea');
    if (!field) return;
    docara.example.log('change', {name: field.getAttribute('name'), length: field.value.length});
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
