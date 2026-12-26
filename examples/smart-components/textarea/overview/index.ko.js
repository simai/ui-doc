// 제출할 때 문의를 검증하고 사용자가 문구를 수정한 뒤 필드를 벗어나면 오류를 해제합니다.
const MESSAGES = {
  subject: '주제를 알려주시면, 그에 따라 적절한 표현을 찾겠습니다.',
  details: '이것을 설명해 주세요, 적어도 20 문자들',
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
  // 예제 프레임에서는 폼을 보내지 않고 버튼이 필드를 검사한 뒤 제출할 값을 로그에 표시합니다.
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    const valid = fields.map(check).every(Boolean);
    docara.example.log('FormData', valid ? Object.fromEntries(new FormData(form)) : {valid: false});
    if (!valid) fields.find((field) => field.hasAttribute('invalid'))?.focus();
  });
};

initialize();
