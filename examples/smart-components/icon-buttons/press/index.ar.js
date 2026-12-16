// تصل الصحافة ك click. يرسل زر أيقونة submit شكله مثل أي زر submit.
const initialize = async () => {
  await customElements.whenDefined('sf-button-icon');
  const form = document.querySelector('#icon-buttons-search');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  for (const button of document.querySelectorAll('sf-button-icon[data-action]')) {
    button.onClick(() => docara.example.log('click', button.getAttribute('aria-label')));
  }
  // الإطار المثال هو رمل دون allow-forms، وبالتالي فإن المتصفح أبدا يطلق النار submit هنا: المثال يقرأ الصحافة من زر submit ويطبع ما النموذج سوف ترسل. على صفحة، والاستماع إلى submit نفسها.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `${form.getAttribute('action')}, q=${form.querySelector('sf-input').value}`);
  });
};

initialize();
