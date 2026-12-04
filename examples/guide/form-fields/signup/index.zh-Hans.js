const form = document.querySelector('#signup-form');
const messages = {
  name: '请输入姓名',
  email: '请输入完整的电子邮箱，例如 xiaoyu@example.com',
  password: '密码至少需要八个字符',
};

const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', () => {
  const fields = [...form.querySelectorAll('.sf-input input')];
  const hintOf = (input) => {
    const field = input.closest('.sf-input');
    return field.dataset.hint ?? field.querySelector('.sf-input-hint-text-wrap')?.textContent ?? '';
  };
  const hints = new Map(fields.map((input) => [input, hintOf(input)]));

  const check = (input) => {
    const valid = input.checkValidity();
    SF.Input.setState(input, valid
      ? {invalid: false, errorMessage: hints.get(input)}
      : {invalid: true, errorMessage: messages[input.name]});
    return valid;
  };

  fields.forEach((input) => input.addEventListener('blur', () => check(input)));

  form.addEventListener('submit', (event) => {
    const invalid = fields.filter((input) => !check(input));
    // 示例只显示实际提交时会发送什么，不会发送表单。
    event.preventDefault();
    const result = form.querySelector('#signup-result');
    if (invalid.length) {
      result.textContent = '';
      invalid[0].focus();
      return;
    }
    result.textContent = `所有字段均已正确填写。实际提交时将向服务器发送此邮箱的表单： ${form.elements.email.value}.`;
  });
}));

// 示例框禁止提交表单，有些浏览器甚至不会触发提交事件。这里在点击按钮时显式请求提交。普通网站无需这一步。
form.querySelector('[type="submit"]').addEventListener('click', (event) => {
  event.preventDefault();
  form.dispatchEvent(new Event('submit', {cancelable: true}));
});
