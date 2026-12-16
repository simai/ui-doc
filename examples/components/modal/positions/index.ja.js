const startModalPositions = (Modal) => {
  const variants = {
    'center': ['注文 418 を削除しますか？', '<p class="m-0">注文とその履歴が削除されます。この操作は取り消せません。</p>', {position: 'center', size: 'question'}],
    'top': ['メンテナンスのお知らせ', '<p class="m-0">11 月 16 日の 2:00 から 4:00 まで、カード決済をご利用いただけません。</p>', {position: 'top'}],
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
