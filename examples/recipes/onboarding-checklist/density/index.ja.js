(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelectorAll('[data-demo="density-start"]').forEach((list) => list.setItems({items: [
    {id: 'theme', text: '設定を選択', supporting: '完了', icon: 'check_circle'},
    {id: 'logo', text: 'ロゴを追加する', supporting: '2 ミニ', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'ドメインを接続', supporting: '5 1分', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}}));
})();
