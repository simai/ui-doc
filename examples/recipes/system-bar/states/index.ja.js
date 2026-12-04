(async () => {
  const disk = {id: 'disk', level: 'error', text: 'ディスクが満たされている 98 %: サイトはファイルやベースを保存するのをやめる.', source: 'サーバー', action: {label: '場所を解放', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'ライセンス SIMAI Pro 終わる 30 11月.', source: 'ライセンス', action: {label: '延長', href: '#licence'}, acknowledge: {label: '読む'}};
  const trial = {id: 'trial', level: 'info', text: '試用期間:残り 9 日々.', source: 'プラン', acknowledge: {label: '読む'}};
  const site = {id: 'site', level: 'info', text: '☆ ☆ 02:00 まで 03:00 サイト更新:注文後 03:00.'};
  await customElements.whenDefined('sf-alert-bar');
  const put = (id, items) => {
    const bar = document.querySelector(id);
    bar.items = items;
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  };
  put('#st-error', [disk]);
  put('#st-warning', [licence]);
  put('#st-many', [disk, licence, trial]);
  put('#st-site', [site]);
})();
