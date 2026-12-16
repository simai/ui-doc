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

// 对话框会复制插槽中的表单，因此在 document 上监听事件。
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.matches('[data-modal-form="feedback"]')) return;
  event.preventDefault();
  const email = new FormData(form).get('email');
  document.querySelector('#smart-modal-form-result').textContent = `已从 ${email} 发送反馈`;
  document.querySelector('sf-modal[modal-id="smart-modal-form"]').close();
});
