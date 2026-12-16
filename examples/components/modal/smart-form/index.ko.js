// 대화 상자는 슬롯 폼의 복사본을 표시하므로 document에서 이벤트를 수신합니다.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="feedback"]')) return;
  event.preventDefault();
  const email = new FormData(form).get('email');
  document.querySelector('#smart-modal-form-result').textContent = `후기를 보낸 이메일 ${email}`;
  document.querySelector('sf-modal[modal-id="smart-modal-form"]').close();
});
