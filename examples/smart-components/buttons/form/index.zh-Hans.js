// 提交按钮将自身的名称和值随表单发送。onClick 返回元素，执行期间的 loading 状态保持按钮宽度。
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const form = document.querySelector('#buttons-form');
  const exporter = document.querySelector('#buttons-form-export');
  if (!form || !exporter || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // 示例沙箱未启用 allow-forms，不会触发表单 submit；这里监听提交按钮并输出原本要提交的值。实际页面应监听 submit 事件。
  form.addEventListener('click', (event) => {
    const submitter = event.target.closest('button[type="submit"]');
    if (!submitter) return;
    event.preventDefault();
    const data = new FormData(form, submitter);
    docara.example.log('submit', `intent=${data.get('intent')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', '表单已清空'));
  exporter.onClick(() => {
    if (exporter.hasAttribute('loading')) return;
    docara.example.log('click', '导出中，loading 已启用');
    exporter.setAttribute('loading', '');
    setTimeout(() => {
      exporter.removeAttribute('loading');
      docara.example.log('完成', 'loading 已移除');
    }, 1500);
  });
};

initialize();
