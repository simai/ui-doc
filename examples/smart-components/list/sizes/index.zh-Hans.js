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

// 使用三种尺寸展示相同的记录。
const rows = [
  {id: 's1', text: '邀请邮件', supporting: '模板', icon: 'mail'},
  {id: 's2', text: '账单', supporting: '模板', icon: 'receipt'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  for (const list of document.querySelectorAll('[data-list-sizes-example]')) {
    if (list.dataset.exampleReady === 'true') continue;
    list.dataset.exampleReady = 'true';
    list.setItems({items: rows, options: {hasMore: false}});
  }
};

initialize();
