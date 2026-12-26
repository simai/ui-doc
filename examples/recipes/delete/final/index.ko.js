// 되돌릴 수 없는 삭제는 대화상자에서 확인합니다. 결과를 차분하게 설명하고 확인 문구를 별도 줄에 표시한 뒤 사용자가 이름을 입력하게 합니다. 빨간색 삭제 버튼은 활성 상태를 유지합니다. 너무 일찍 누르면 입력 필드로 포커스를 옮기고 입력할 값을 안내합니다.
const NAME = 'shop-example';

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches('[data-final-form]')) return;
  event.preventDefault();
  const field = form.querySelector('sf-input[name="confirm"]');
  if (String(field.value ?? '').trim() !== NAME) {
    field.setAttribute('invalid', '');
    field.focus();
    docara.example.log('invalid', {typed: String(field.value ?? '')});
    return;
  }
  document.querySelector('sf-modal[modal-id="final-modal"]').close();
  document.querySelector('#final-result').textContent = `사이트 ${NAME} 삭제됨.`;
  docara.example.log('deleted', {site: NAME});
});

document.addEventListener('input', (event) => {
  const field = event.target.closest?.('sf-input[name="confirm"]');
  if (field && String(field.value ?? '').trim() === NAME) field.removeAttribute('invalid');
});
