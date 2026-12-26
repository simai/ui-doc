const startModalSize = (Modal) => {
  document.documentElement.lang = 'zh-Hans';
  window.SF.language.register('sf-modal', 'zh-Hans', {close: '关闭'});
  const variants = {
    'question': ['删除“验收单”文件夹？', '<p class="m-0">确认对话框宽 28rem。</p>', {size: 'question'}],
    'form': ['重命名文件夹', '<p class="m-0">默认使用 36rem 宽的表单对话框，适用于五至七个字段以内的简短任务。</p>', {}],
    'wide': ['套餐对比', '<p class="m-0">宽对话框为 48rem，适合阅读、显示表格或比较内容。</p>', {size: 'wide'}],
    'full': ['合同_2026.pdf', '<p class="m-0">文档已全屏打开。</p>', {size: 'full'}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-size-${key}`;
    if (Modal.registry.has(id)) return;

    new Modal({
      id,
      param: {
        container: '#modal-example-box',
        title,
        html,
        ...options,
      },
    });
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalSize);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalSize), {once: true});
}
