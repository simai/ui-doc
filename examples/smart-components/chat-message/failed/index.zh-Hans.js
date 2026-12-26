// 宿主应用提供错误提示和额度用尽时的提示。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const failed = document.querySelector('#chat-message-failed');
  const limit = document.querySelector('#chat-message-limit');
  if (!failed || !limit || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  failed.lang = 'zh-Hans';
  limit.lang = 'zh-Hans';
  SF.language.register('sf-chat-message', failed.lang, {
    "action-check": "刷新",
    "action-copied": "已复制回复",
    "action-copy": "复制回复",
    "action-copy-failed": "复制失败",
    "action-down": "没有帮助",
    "action-retry": "重试",
    "action-stop": "停止回复",
    "action-thanks": "感谢您的评价",
    "action-up": "有帮助",
    "assistant": "助手",
    "limit-resets": "额度将于 {date} 重置",
    "speaker-assistant": "AI",
    "tools-more": "更多"
  });
  // 单独展示消息时，由页面标记最新回复。
  failed.classList.add('sf-chat-message--last');
  failed.message = {id: 'msg_07', role: 'assistant', status: 'failed', text: '未能获取回复。'};
  limit.message = {id: 'msg_06', role: 'assistant', status: 'limit', text: '本月提问额度已用完。', limit_resets_at: '2026-12-01T00:00:00Z'};
};

initialize();
