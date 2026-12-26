// تقوم الصفحة بتعيين الخطأ وإزالته: بعد أن يقوم الشخص بتصحيح العنوان ويغادر الحقل ، يمر الشيك ويذهب غير صالح.
const initialize = async () => {
  await customElements.whenDefined('sf-input');
  const email = document.querySelector('sf-input[name="email"]');
  if (!email || email.dataset.exampleReady === 'true') return;
  email.dataset.exampleReady = 'true';
  email.addEventListener('change', () => {
    const valid = email.getInputElement().checkValidity();
    email.toggleAttribute('invalid', !valid);
    if (valid) email.removeAttribute('error-message');
    else email.setAttribute('error-message', 'أدخل عنوان بريد إلكتروني كامل، مثل ivanov@example.com');
    docara.example.log('change', {value: email.value, invalid: !valid});
  });
};

initialize();
