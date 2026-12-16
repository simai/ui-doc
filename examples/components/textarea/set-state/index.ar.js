const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', () => {
  const field = document.querySelector('textarea[name="comment"]');
  const result = document.querySelector('#textarea-result');
  const hint = 'ما التعليمات التي يحتاج إليها مندوب التوصيل؟';

  // تتحقّق الصفحة من النصّ ويعرض المكوّن الخطأ في التلميح.
  const check = () => {
    const short = field.value.trim().length < 10;
    SF.Textarea.setState(field, short
      ? {error: true, errorMessage: 'أدخل عشرة أحرف على الأقل'}
      : {error: false, errorMessage: hint});
    return !short;
  };

  document.querySelector('#textarea-check').addEventListener('click', () => {
    result.textContent = check() ? 'تم استلام التعليق.' : '';
  });
  field.addEventListener('input', () => {
    if (field.closest('.sf-textarea').classList.contains('error')) check();
  });
}));
