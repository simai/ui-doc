// モーダルはスロットフォームのコピーを表示するため、両方のリスナーはドキュメント上に存在し、イベントからフィールドを取得する：表示されているコピーのいずれかに達する。SF.Input.setStateはそのコピーに対して通常のフィールドと同様に動作する。
const HINT = 'このアドレスに招待が届きます';

const checkEmail = (input) => {
  let message = '';
  if (input.validity.valueMissing) message = 'メールアドレスを指定してください';
  else if (input.validity.typeMismatch) message = 'アドレスは次の形式でなければなりません name@example.com';

  SF.Input.setState(input, message
    ? { invalid: true, errorMessage: message }
    : { invalid: false, errorMessage: HINT });
  return !message;
};

// フィールドに入力があるかをチェックするか、もしくはエラーが既に表示されている場合にのみチェックを行う。ウィンドウを開けただけのユーザーに責めない。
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
    `招待が送信されました ${input.value}`;
  form.reset();
  SF.Input.setState(input, { invalid: false, errorMessage: HINT });
  // close() は、ウィンドウを表示したボタンに戻すfocusを返します。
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
