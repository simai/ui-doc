// 페이지가 오류를 관리합니다. 이메일을 수정하고 필드를 벗어나 검사를 통과하면 invalid를 해제합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const email = document.querySelector('sf-input[name="email"]');
  if (!email || email.dataset.exampleReady === 'true') return;
  email.dataset.exampleReady = 'true';
  email.addEventListener('change', () => {
    const valid = email.getInputElement().checkValidity();
    email.toggleAttribute('invalid', !valid);
    if (valid) email.removeAttribute('error-message');
    else email.setAttribute('error-message', '전체 주소를 입력하세요. 예: ivanov@example.com');
    docara.example.log('change', {value: email.value, invalid: !valid});
  });
};

initialize();
