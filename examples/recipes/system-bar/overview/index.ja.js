(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: 'ディスクが満たされている 98 %: サイトはファイルやベースを保存するのをやめる.', source: 'サーバー', time: '2026-11-14T08:58:00+03:00', action: {label: '場所を解放', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'shop.example.ru もはや答えない。 12 1分.', source: 'サイト shop.example.ru', time: '2026-11-14T08:48:00+03:00', action: {label: 'サイト開設', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'ライセンス SIMAI Pro 終わる 30 11月以降、更新は終了します。.', source: 'ライセンス', time: '2026-11-14T07:00:00+03:00', action: {label: '延長', href: '#licence'}, acknowledge: {label: '読む'}},
    trial: {id: 'trial', level: 'info', text: '試用期間:残り 9 日々.', source: 'プラン', time: '2026-11-14T06:00:00+03:00', action: {label: 'プランを選択', href: '#tariff'}, acknowledge: {label: '読む'}},
  };
  const sets = {
    one: [messages.licence],
    many: [messages.licence, messages.disk, messages.down, messages.trial],
    error: [messages.disk],
    none: [],
  };
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#bar-main');
  const seen = new Set();
  let current = 'many';
  const show = () => { bar.items = sets[current].filter((item) => !seen.has(item.id)); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => { seen.add(event.detail?.id); show(); });
  document.querySelector('#bar-state').addEventListener('sf-button-group-change', (event) => {
    current = event.detail?.value ?? current;
    seen.clear();
    show();
  });
  show();
})();
