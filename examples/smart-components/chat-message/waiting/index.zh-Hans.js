// 助手正在撰写回复时，消息区显示当前进度。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-waiting');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.lang = 'zh-Hans';
  SF.language.register('sf-chat-message', node.lang, {
    "action-stop": "停止回复",
    "assistant": "助手",
    "speaker-assistant": "AI",
    "stage-writing": "正在撰写回复",
    "steps-label": "工作步骤",
    "steps-done": "已完成",
    "steps-running": "正在处理",
    "status-delayed": "回复延迟"
  });
  node.message = {id: 'msg_04', role: 'assistant', status: 'running', stage: 'writing'};
};

initialize();
