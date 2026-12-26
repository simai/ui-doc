const startModalPositions = (Modal) => {
  document.documentElement.lang = 'zh-Hans';
  window.SF.language.register('sf-modal', 'zh-Hans', {close: '关闭'});
  const variants = {
    'center': ['删除 418 号订单？', '<p class="m-0">订单及其历史记录将被永久删除，无法恢复。</p>', {position: 'center', size: 'question'}],
    'top': ['维护通知', '<p class="m-0">11 月 16 日 02:00 至 04:00 暂停银行卡支付。</p>', {position: 'top'}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-positions-${key}`;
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
  window.SF.Loader.ready('Modal', startModalPositions);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalPositions), {once: true});
}
