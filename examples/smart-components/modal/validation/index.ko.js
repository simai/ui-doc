// 대화 상자에는 슬롯 폼의 복사본이 표시됩니다. 두 리스너 모두 document에서 이벤트를 받고 이벤트 대상에서 현재 보이는 필드를 찾습니다. 이 필드에도 SF.Input.setState를 사용할 수 있습니다.
const HINT = '이 주소로 초대장을 보냅니다';

const checkEmail = (input) => {
  let message = '';
  if (input.validity.valueMissing) message = '이메일을 입력하세요';
  else if (input.validity.typeMismatch) message = '이메일 주소 형식 name@example.com';

  SF.Input.setState(input, message
    ? { invalid: true, errorMessage: message }
    : { invalid: false, errorMessage: HINT });
  return !message;
};

// 사용자가 값을 입력했거나 이미 오류가 표시된 경우에만 포커스를 떠날 때 검증합니다. 처음 창을 열었을 때는 오류를 표시하지 않습니다.
document.addEventListener('focusout', (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !input.closest('[data-modal-form="invite"]')) return;
  if (!input.value && !input.classList.contains('error')) return;
  checkEmail(input);
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="invite"]')) return;
  event.preventDefault();

  const input = form.elements.email;
  if (!checkEmail(input)) {
    input.focus();
    return;
  }

  document.querySelector('#smart-modal-validation-result').textContent =
    `초대를 보낸 주소 ${input.value}`;
  form.reset();
  SF.Input.setState(input, { invalid: false, errorMessage: HINT });
  // close()는 창을 열었던 버튼으로 포커스를 돌려줍니다.
  document.querySelector('sf-modal[modal-id="smart-modal-validation"]').close();
});
