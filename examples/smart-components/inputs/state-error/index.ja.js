// ページはエラーを設定し、それを削除します。住所を正しく修正してフィールドを離すと、チェックが通過し「invalid」がなくなるです。
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const email = document.querySelector('sf-input[name="email"]');
  if (!email || email.dataset.exampleReady === 'true') return;
  email.dataset.exampleReady = 'true';
  email.addEventListener('change', () => {
    const valid = email.getInputElement().checkValidity();
    email.toggleAttribute('invalid', !valid);
    if (valid) email.removeAttribute('error-message');
    else email.setAttribute('error-message', '完全に目的のアドレスを入力してください。たとえば ivanov@example.com');
    docara.example.log('change', {value: email.value, invalid: !valid});
  });
};

initialize();
