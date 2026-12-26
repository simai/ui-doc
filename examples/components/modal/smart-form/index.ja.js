// モーダルはスロット内のフォームの複製を表示するため、イベントは document で受け取ります。
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="feedback"]')) return;
  event.preventDefault();
  const email = new FormData(form).get('email');
  document.querySelector('#smart-modal-form-result').textContent = `フィードバックが次のアドレスから送信されました ${email}`;
  document.querySelector('sf-modal[modal-id="smart-modal-form"]').close();
});
