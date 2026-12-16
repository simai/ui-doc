const startModalExample = (Modal) => {
  document.documentElement.lang = 'zh-Hans';
  window.SF.language.register('sf-modal', 'zh-Hans', {close: '关闭'});
  if (Modal.registry.has('modal-example')) return;

  const text = document.createElement('p');
  text.className = 'm-0';
  text.textContent = '项目成员将可以访问新版本。';

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.dataset.sfModalClose = 'modal-example';
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };

  // 操作按钮位于底部：主操作排在行首，“取消”位于旁边，使用低强调样式。
  new Modal({
    id: 'modal-example',
    param: {
      container: '#modal-example-box',
      title: '发布更改？',
      size: 'question',
      contentNodes: [text],
      footerNodes: [
        button('发布', 'sf-button--default sf-button--primary'),
        button('取消', 'sf-button--ghost sf-button--on-surface'),
      ],
    },
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalExample);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalExample), {once: true});
}
