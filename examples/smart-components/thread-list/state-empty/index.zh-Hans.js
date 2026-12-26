// 列表为空时，显示新建会话的入口。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-empty');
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
  list.setThreads([], {hasMore: false});
};

initialize();
