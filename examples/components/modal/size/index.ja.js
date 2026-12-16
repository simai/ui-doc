const startModalSize = (Modal) => {
  const variants = {
    'question': ['「受領書」フォルダーを削除しますか？', '<p class="m-0">確認ダイアログの幅は 28rem です。</p>', {size: 'question'}],
    'form': ['フォルダー名の変更', '<p class="m-0">標準のフォームダイアログの幅は 36rem です。入力欄が 5〜7 個までの簡単な作業に適しています。</p>', {}],
    'wide': ['料金プランの比較', '<p class="m-0">幅 48rem のダイアログは、文章や表の閲覧、項目の比較に適しています。</p>', {size: 'wide'}],
    'full': ['契約書_2026.pdf', '<p class="m-0">文書を全画面で表示しています。</p>', {size: 'full'}],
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
