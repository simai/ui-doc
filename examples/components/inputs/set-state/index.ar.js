const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', () => {
  const field = document.querySelector('input[name="email"]');
  const hint = 'سنرسل الدعوة إلى هذا العنوان';

  // تتحقّق الصفحة من القيمة، ويعرض المكوّن حالتها.
  const check = () => {
    const personal = /@(gmail|mail|yandex)\./.test(field.value);
    SF.Input.setState(field, personal
      ? {invalid: true, errorMessage: 'أدخل بريدك الإلكتروني الخاص بالعمل'}
      : {invalid: false, errorMessage: hint});
  };

  document.querySelector('#inputs-check').addEventListener('click', check);
  // عند تعيين القيمة برمجيًا يتلقّى الحقل الحدث input كما يحدث عند الكتابة.
  document.querySelector('#inputs-fix').addEventListener('click', () => {
    SF.Input.setState(field, {value: 'ivan@company.ru'});
    check();
  });
}));
