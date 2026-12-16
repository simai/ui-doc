// يرسل زر submit name و value مع النموذج ؛ onClick يعيد العنصر ، ويحافظ التحميل على عرض الزر أثناء تشغيل العمل.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const form = document.querySelector('#buttons-form');
  const exporter = document.querySelector('#buttons-form-export');
  if (!form || !exporter || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // الإطار المثال هو رمل دون allow-forms, وبالتالي فإن المتصفح أبدا يطلق النار submit هنا: المثال يقرأ الصحافة من زر submit ويطبع ما النموذج سوف ترسل. على صفحة, الاستماع إلى submit نفسها.
  form.addEventListener('click', (event) => {
    const submitter = event.target.closest('button[type="submit"]');
    if (!submitter) return;
    event.preventDefault();
    const data = new FormData(form, submitter);
    docara.example.log('submit', `intent=${data.get('intent')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'إعادة تعيين النموذج'));
  exporter.onClick(() => {
    if (exporter.hasAttribute('loading')) return;
    docara.example.log('click', 'تصدير — loading');
    exporter.setAttribute('loading', '');
    setTimeout(() => {
      exporter.removeAttribute('loading');
      docara.example.log('تم', 'loading تم تطهيرها');
    }, 1500);
  });
};

initialize();
