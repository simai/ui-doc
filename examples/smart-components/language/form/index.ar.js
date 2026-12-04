// المنتقى هو حقل نموذج: submit يرسل رمزه تحت name ، reset يعيد value الذي كتب به. المثال يحتفظ النموذج على الصفحة ويسرد ما سيرسله.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const form = document.querySelector('#language-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // الإطار المثال هو رمل دون allow-forms، وبالتالي فإن المتصفح أبدا يطلق النار submit هنا: المثال يقرأ الصحافة من زر submit ويطبع ما النموذج سوف ترسل. على صفحة، والاستماع إلى submit نفسها.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `language=${new FormData(form).get('language')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'القيمة المستعادة إلى de'));
};

initialize();
