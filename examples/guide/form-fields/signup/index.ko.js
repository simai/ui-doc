const form = document.querySelector('#signup-form');
const messages = {
  name: '이름을 입력하세요.',
  email: '이메일 주소 전체를 입력하세요. 예: minji@example.com',
  password: '비밀번호를 8자 이상 입력하세요.',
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
    // 이 예제에서는 서버로 전송하는 대신 제출 결과를 표시합니다.
    event.preventDefault();
    const result = form.querySelector('#signup-result');
    if (invalid.length) {
      result.textContent = '';
      invalid[0].focus();
      return;
    }
    result.textContent = `입력한 내용이 모두 유효합니다. 실제 폼에서는 ${form.elements.email.value} 주소로 가입을 요청합니다.`;
  });
}));

// 문서의 예제 프레임에서는 폼 제출이 차단되어 submit 이벤트가 발생하지 않을 수 있습니다.
// 이때도 예제를 실행할 수 있도록 버튼에서 제출 이벤트를 보냅니다. 실제 사이트에서는 필요하지 않습니다.
form.querySelector('[type="submit"]').addEventListener('click', (event) => {
  event.preventDefault();
  form.dispatchEvent(new Event('submit', {cancelable: true}));
});
