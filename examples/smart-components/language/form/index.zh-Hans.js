// 选择器作为表单字段提交语言代码，重置后恢复初始值。本例停留在当前页并展示将要提交的内容。

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const form = document.querySelector('#language-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // 示例框架的沙箱未启用 allow-forms，因此不会触发 submit。本例监听提交按钮并显示拟提交的内容；实际页面应直接监听 submit。
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `language=${new FormData(form).get('language')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', '值恢复为 de'));
};

initialize();
