const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', () => {
  const field = document.querySelector('textarea[name="comment"]');
  const result = document.querySelector('#textarea-result');
  const hint = '快递员需要了解什么';

  // 页面负责验证文本，组件在提示区显示错误。
  const check = () => {
    const short = field.value.trim().length < 10;
    SF.Textarea.setState(field, short
      ? {error: true, errorMessage: '请输入至少十个字符'}
      : {error: false, errorMessage: hint});
    return !short;
  };

  document.querySelector('#textarea-check').addEventListener('click', () => {
    result.textContent = check() ? '评论已提交。' : '';
  });
  field.addEventListener('input', () => {
    if (field.closest('.sf-textarea').classList.contains('error')) check();
  });
}));
