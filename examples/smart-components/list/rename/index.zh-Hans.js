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

// 就地重命名。若新名称为空，页面会恢复原名。
const initializeRenameExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-rename');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const folders = [
    {id: 'd1', text: '合同', icon: 'folder'},
    {id: 'd2', text: '账单', icon: 'folder'},
    {id: 'd3', text: '商品照片', icon: 'folder'},
  ];
  list.setItems({items: folders, options: {hasMore: false}});
  list.addEventListener('sf-list-rename', (event) => {
    const folder = folders.find((item) => item.id === event.detail.id);
    if (!event.detail.text.trim()) {
      event.preventDefault();
      return;
    }
    if (folder) folder.text = event.detail.text;
  });
};

initializeRenameExample();
