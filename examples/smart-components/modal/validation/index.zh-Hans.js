customElements.whenDefined('sf-modal').then(() => {
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-modal', 'zh-Hans', {
    "close": "关闭",
    "discard": "放弃更改",
    "discard-heading": "要放弃更改并关闭吗？",
    "frame-failed": "无法加载内嵌页面",
    "keep-editing": "继续编辑",
    "load-failed": "无法加载内容",
    "loading": "正在加载…",
    "minimize": "最小化",
    "title": "对话框"
  });
});

// 对话框会复制插槽表单。在 document 上监听事件，并从事件获取当前显示的字段。SF.Input.setState 可直接更新该副本。
const HINT = '邀请将发送到此邮箱';

const checkEmail = (input) => {
  let message = '';
  if (input.validity.valueMissing) message = '请输入电子邮箱';
  else if (input.validity.typeMismatch) message = '请输入类似 name@example.com 的有效邮箱地址';

  SF.Input.setState(input, message
    ? { invalid: true, errorMessage: message }
    : { invalid: false, errorMessage: HINT });
  return !message;
};

// 若用户已经输入内容或字段已有错误，失焦时检查；仅打开对话框不会提示错误。
document.addEventListener('focusout', (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !input.closest('[data-modal-form="invite"]')) return;
  if (!input.value && !input.classList.contains('error')) return;
  checkEmail(input);
});

const invite = (form) => {
  const input = form.elements.email;
  if (!checkEmail(input)) {
    input.focus();
    return;
  }

  document.querySelector('#smart-modal-validation-result').textContent =
    `邀请已发送至 ${input.value}`;
  form.reset();
  SF.Input.setState(input, { invalid: false, errorMessage: HINT });
  // close() 将焦点还给打开对话框的按钮。
  document.querySelector('sf-modal[modal-id="smart-modal-validation"]').close();
};

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[type="submit"]');
  if (!button?.form?.matches('[data-modal-form="invite"]')) return;
  event.preventDefault();
  invite(button.form);
});

document.addEventListener('submit', (event) => {
  if (!event.target.matches('[data-modal-form="invite"]')) return;
  event.preventDefault();
  invite(event.target);
});
