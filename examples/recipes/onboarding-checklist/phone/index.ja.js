(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: '設定を選択', supporting: '完了', icon: 'check_circle'},
    {id: 'logo', text: 'ロゴを追加する', supporting: '完了', icon: 'check_circle'},
    {id: 'page', text: '最初のページを作成', supporting: '完了', icon: 'check_circle'},
    {id: 'domain', text: 'ドメインをショップサイトに接続する', supporting: '5 1分', icon: 'radio_button_unchecked'},
    {id: 'team', text: '同僚を呼び出す', supporting: '1 1分', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
