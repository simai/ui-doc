document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-list').then(() => {
  SF.language.register('sf-list', 'zh-Hans', {
    "actions-label": "操作：{text}",
    "count-label": {
      "one": "{n} 条未读",
      "other": "{n} 条未读"
    },
    "empty-text": "暂无内容",
    "files-drop-text": "松开以上传到“{target}”",
    "label": "列表",
    "loading-more-text": "正在加载…",
    "loading-text": "正在加载列表",
    "more-text": "显示更多",
    "pick-label": "选择{text}",
    "pinned-text": "已置顶",
    "rename-label": "新名称",
    "rename-text": "重命名",
    "undated-text": "无日期",
    "ungrouped-text": "其他",
    "unread-text": "未读",
    "untitled-text": "未命名"
  });
});

customElements.whenDefined('sf-time').then(() => {
  SF.language.register('sf-time', 'zh-Hans', {
    "date-at": "{date} {time}",
    "just-now": "刚刚",
    "yesterday-at": "{day} {time}",
    "zone-europe-moscow": "莫斯科"
  });
});

// 页面负责记录已打开的行，并将其 id 写回列表。
const initializeOpenExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-open');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'm1', text: '订单 1042 已付款', supporting: '今天, 9:40', icon: 'mail'},
    {id: 'm2', text: '配送反馈', supporting: '昨天', icon: 'mail'},
    {id: 'm3', text: '退货订单 1017', supporting: '11 月 12 日', icon: 'mail'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
};

initializeOpenExample();
