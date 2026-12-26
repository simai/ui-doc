(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const admin = document.querySelector('#phone-admin');
  const site = document.querySelector('#phone-site');
  admin.items = [
    {id: 'disk', level: 'error', text: 'ディスクが満たされている 98 %: サイトはファイルやベースを保存するのをやめる.', source: 'サーバー', action: {label: '場所を解放', href: '#disk'}},
    {id: 'licence', level: 'warning', text: 'ライセンス SIMAI Pro 終わる 30 11月.', action: {label: '延長', href: '#licence'}, acknowledge: {label: '読む'}},
  ];
  site.items = [{id: 'site', level: 'info', text: '☆ ☆ 02:00 まで 03:00 サイト更新:注文後 03:00.'}];
  [admin, site].forEach((bar) => bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault()));
})();
