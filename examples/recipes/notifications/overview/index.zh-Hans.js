// 点击顶栏的铃铛打开通知，未读行带“新”标记。
// 铃铛显示未读数。打开通知行可标为已读，也可以一次全部标为已读。
// “未读”只显示尚未阅读的通知，按读者所在时区的日期分组。
const now = new Date();
const at = (days, hours, minutes) => {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};
const notes = [
  {id: 'n1', text: '新订单 1042', supporting: '林安 · 3,490 元', icon: 'shopping_bag', date: at(0, 9, 41), unread: true},
  {id: 'n2', text: '备份创建失败', supporting: '磁盘空间不足', icon: 'error', date: at(0, 4, 0), unread: true},
  {id: 'n3', text: '商品“保温杯”收到评价', supporting: '5 星 · “保温一整天”', icon: 'reviews', date: at(1, 18, 12), unread: true},
  {id: 'n4', text: '订单 1039 已付款', supporting: '陈明 · 6,750 元', icon: 'payments', date: at(1, 11, 30)},
  {id: 'n5', text: '证书已续期', supporting: 'nord-wind.example 有效期至 12 月 14 日', icon: 'verified', date: at(3, 10, 0)},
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
      .map(({unread: isUnread, ...note}) => ({...note, badge: isUnread ? {text: '新', tone: 'info'} : undefined}));
    list.setItems({items: rows, options: {hasMore: false}});
    bell.setAttribute('badge-count', String(unread));
    bell.setAttribute('badge-label', unread ? `${unread} 条未读通知` : '');
    filter.items = [{value: 'all', label: '全部'}, {value: 'unread', label: '未读', count: unread}];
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
