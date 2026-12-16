// 只有一个联系人时，按钮只显示名称，不能打开菜单。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-single');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.lang = 'zh-Hans';
  SF.language.register('sf-chat-interlocutor', picker.lang, {
    "assistant-text": "助手",
    "button-label": "助手：{title}",
    "change-text": "切换助手会开始新的会话",
    "group-knowledge-text": "知识库助手",
    "group-own-text": "我的助手",
    "menu-label": "选择助手",
    "search-empty-text": "未找到匹配的助手",
    "search-placeholder": "搜索助手"
  });
  picker.options = [{id: 'personal', title: '我的助手'}];
};

initialize();
