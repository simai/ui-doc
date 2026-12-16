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

// group-by="day" 按读者时区的自然日分组；示例日期相对于现在计算。
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: '商品退货', supporting: '助手：请提交申请…', date: hoursAgo(0.5)},
    {id: 't2', text: '季度计划', supporting: '你：明天发给你', date: hoursAgo(26)},
    {id: 't3', text: '报告访问权限', date: hoursAgo(28)},
    {id: 't4', text: '套餐', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
