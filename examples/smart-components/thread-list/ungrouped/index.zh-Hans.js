// 宿主应用提供会话并响应列表事件。本例不分组，也不显示归档入口。
const day = 24 * 60 * 60 * 1000;
const now = Date.now();
const threads = [
  {id: 't1', title: '商品目录上线计划', updated_at: new Date(now - 20 * 60 * 1000).toISOString(), caption: '安娜：已确认设计稿', unread: 2},
  {id: 't2', title: '付款问题', updated_at: new Date(now - 3 * 60 * 60 * 1000).toISOString(), caption: '助手：账单已发送'},
  {id: 't3', title: '九月报告', updated_at: new Date(now - day - 60 * 60 * 1000).toISOString()},
  {id: 't4', title: '网站迁移', updated_at: new Date(now - 5 * day).toISOString(), caption: '奥列格：DNS 记录已更新'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-ungrouped');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.lang = 'zh-Hans';
  SF.language.register('sf-chat-threads', list.lang, {
    "activity-done": "已完成",
    "activity-failed": "执行失败",
    "activity-running": "正在执行",
    "activity-stopped": "已停止",
    "activity-waiting": "等待您回复",
    "archive-empty-text": "暂无已归档的会话",
    "archive-text": "归档",
    "archive-view": "已归档",
    "back-text": "返回会话列表",
    "create-text": "新建会话",
    "empty-text": "暂无会话",
    "label": "会话",
    "unarchive-text": "取消归档"
  });
  list.setThreads(threads, {hasMore: false});
  list.addEventListener('sf-chat-threads-open', (event) => { list.selected = event.detail.id; });
  list.addEventListener('sf-chat-threads-archive', (event) => { list.removeThread(event.detail.id); });
};

initialize();
