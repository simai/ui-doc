const startModalBackdrop = (Modal) => {
  const variants = {
    'default': ['請求書 418 の支払いを行いますか？', '<p class="m-0">カードに 12,400 円を請求します。</p>', {size: 'question'}],
    'focus': ['マイページにログイン', '<p class="m-0">背後のページが暗くなり、少しぼかして表示されます。</p>', {overlayPreset: 'focus'}],
    'none': ['法人番号の入力方法', '<p class="m-0">法人番号を 13 桁の数字で入力してください。</p>', {overlay: false}],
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
