// ベルから通知が開始されます。未読の行には「新しい」バッジが表示され、ベルはそれらをカウントします。「すべてを読む」はすべての行を読み、「未読」は残っているものをのみ表示します。行は、読者のタイムゾーンで1日ごとにグループ化されます。
const now = new Date();
const at = (days, hours, minutes) => {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};
const notes = [
  {id: 'n1', text: '新しい注文 1042', supporting: '青木 花 · 3 490 円', icon: 'shopping_bag', date: at(0, 9, 41), unread: true},
  {id: 'n2', text: 'バックアップは作成されていません。', supporting: 'ディスクにスペースがない。', icon: 'error', date: at(0, 4, 0), unread: true},
  {id: 'n3', text: '商品名: 熱輪」', supporting: '5 星 · 「全日熱く保つ」', icon: 'reviews', date: at(1, 18, 12), unread: true},
  {id: 'n4', text: '注文支払い 1039', supporting: 'オレッグ・サフィン · 6 750 円', icon: 'payments', date: at(1, 11, 30)},
  {id: 'n5', text: '証明書延長', supporting: 'nord-wind.ru まで 14 12月', icon: 'verified', date: at(3, 10, 0)},
];

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-popover', 'sf-segmented', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const root = document.querySelector('#notify-root');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  const list = document.querySelector('#notify-list');
  const bell = document.querySelector('#notify-bell');
  const filter = document.querySelector('#notify-filter');
  const readAll = document.querySelector('#notify-read-all');
  let shown = 'all';

  const render = () => {
    const unread = notes.filter((note) => note.unread).length;
    const rows = notes
      .filter((note) => shown === 'all' || note.unread)
      .map(({unread: isUnread, ...note}) => ({...note, badge: isUnread ? {text: '新規', tone: 'info'} : undefined}));
    list.setItems({items: rows, options: {hasMore: false}});
    bell.setAttribute('badge-count', String(unread));
    bell.setAttribute('badge-label', unread ? `${unread} 未読者` : '');
    filter.items = [{value: 'all', label: 'すべて'}, {value: 'unread', label: '未読', count: unread}];
    filter.value = shown;
    readAll.toggleAttribute('disabled', !unread);
  };

  list.addEventListener('sf-list-open', (event) => {
    const note = notes.find((entry) => entry.id === event.detail.id);
    if (note) note.unread = false;
    render();
  });
  readAll.addEventListener('click', () => {
    notes.forEach((note) => { note.unread = false; });
    render();
    docara.example.log('read-all', {});
  });
  filter.addEventListener('change', (event) => {
    shown = event.detail.value;
    render();
  });

  render();
};

initialize();
