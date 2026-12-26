document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-list-timeline').then(() => {
  SF.language.register('sf-list-timeline', 'zh-Hans', {
    "empty-text": "暂无事件",
    "more": "显示更多",
    "loading": "正在加载…",
    "today": "今天",
    "yesterday": "昨天",
    "tomorrow": "明天",
    "status-success": "已完成",
    "status-warning": "警告",
    "status-error": "错误",
    "status-info": "信息",
    "state-done": "已完成",
    "state-current": "当前",
    "state-upcoming": "即将开始",
    "step-status-success": "成功",
    "step-status-warning": "有警告",
    "step-status-error": "有错误",
    "run-changes": {
      "one": "另有 {n} 项更改",
      "other": "另有 {n} 项更改"
    },
    "run-events": {
      "one": "另有 {n} 个事件",
      "other": "另有 {n} 个事件"
    }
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

// “显示更多”触发 sf-list-timeline-load-more；宿主设置 loading，追加下一页，若无更多数据则清除 has-more。点击标题链接会先触发 sf-list-timeline-navigate，此处取消跳转。
const OLDER = [
  {id: 'php', time: '2026-10-20T15:30:00+08:00', icon: 'tune', title: 'PHP 8.3 已为站点启用', actor: '林悦'},
  {id: 'server', time: '2026-10-19T09:00:00+08:00', status: 'success', title: '服务器已连接至面板', actor: '安装程序'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-timeline');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const timeline = document.querySelector('#timeline-overview');
  timeline.addEventListener('sf-list-timeline-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-timeline-navigate', event.detail);
  });
  timeline.addEventListener('sf-list-timeline-load-more', (event) => {
    docara.example.log('sf-list-timeline-load-more', event.detail);
    timeline.loading = true;
    setTimeout(() => {
      timeline.items = [...timeline.items, ...OLDER];
      timeline.loading = false;
      timeline.hasMore = false;
    }, 800);
  });
};

initialize();
