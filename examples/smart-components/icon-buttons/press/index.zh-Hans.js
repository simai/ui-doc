// 点击会触发 click 事件。用于提交的图标按钮与普通提交按钮一样提交表单。
const initialize = async () => {
  await customElements.whenDefined('sf-button-icon');
  const form = document.querySelector('#icon-buttons-search');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  for (const button of document.querySelectorAll('sf-button-icon[data-action]')) {
    button.onClick(() => docara.example.log('click', button.getAttribute('aria-label')));
  }
  // 示例沙箱未启用 allow-forms，不会触发表单 submit；这里监听提交按钮并输出原本要提交的值。实际页面应监听 submit 事件。
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `${form.getAttribute('action')}, q=${form.querySelector('sf-input').value}`);
  });
};

initialize();
