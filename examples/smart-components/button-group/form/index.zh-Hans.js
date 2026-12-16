// 表单按 name=value 提交选中的选项，忽略已禁用的组。重置后恢复标记中给定的初始值。
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const form = document.querySelector('#button-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // 示例沙箱未启用 allow-forms，不会触发表单 submit；这里监听提交按钮并输出原本要提交的值。实际页面应监听 submit 事件。
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    const data = [...new FormData(form)].map(([key, value]) => `${key}=${value}`);
    docara.example.log('submit', data.join(', ') || '空');
  });
  form.addEventListener('reset', () => {
    // 组件在自己的 reset 处理函数中恢复值，因此需要在其执行后读取。
    setTimeout(() => {
      docara.example.log('reset', `period=${form.querySelector('[name="period"]').value}`);
    });
  });
};

initialize();
