// تعرض النافذة نسخة من نموذج الفتحة، لذا يستمع معالج الحدث على document.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="feedback"]')) return;
  event.preventDefault();
  const email = new FormData(form).get('email');
  document.querySelector('#smart-modal-form-result').textContent = `أُرسلت المراجعة من ${email}`;
  document.querySelector('sf-modal[modal-id="smart-modal-form"]').close();
});
