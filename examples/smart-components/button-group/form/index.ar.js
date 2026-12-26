// النموذج يتلقى name — value من الخيار المختار؛ مجموعة disabled مستبعدة، و reset ترجع value التي كتبت بها المجموعة.
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const form = document.querySelector('#button-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // الإطار المثال هو رمل دون allow-forms، وبالتالي فإن المتصفح أبدا يطلق النار submit هنا: المثال يقرأ الصحافة من زر submit ويطبع ما النموذج سوف ترسل. على صفحة، والاستماع إلى submit نفسها.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    const data = [...new FormData(form)].map(([key, value]) => `${key}=${value}`);
    docara.example.log('submit', data.join(', ') || 'فارغ');
  });
  form.addEventListener('reset', () => {
    // المجموعة تعيد value في معالج reset الخاص بها: قراءة بعد ذلك.
    setTimeout(() => {
      docara.example.log('reset', `period=${form.querySelector('[name="period"]').value}`);
    });
  });
};

initialize();
