const startModalBackdrop = (Modal) => {
  document.documentElement.lang = 'zh-Hans';
  window.SF.language.register('sf-modal', 'zh-Hans', {close: '关闭'});
  const variants = {
    'default': ['支付 418 号账单？', '<p class="m-0">银行卡将扣款 12,400 卢布。</p>', {size: 'question'}],
    'focus': ['登录账户', '<p class="m-0">对话框后方的页面会变暗，并稍微模糊。</p>', {overlayPreset: 'focus'}],
    'none': ['如何填写俄罗斯纳税人识别号', '<p class="m-0">俄罗斯企业的纳税人识别号为 10 位，个体经营者的为 12 位。</p>', {overlay: false}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-backdrop-${key}`;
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
  window.SF.Loader.ready('Modal', startModalBackdrop);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalBackdrop), {once: true});
}
