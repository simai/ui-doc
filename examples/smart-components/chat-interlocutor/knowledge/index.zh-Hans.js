// 个人助手排在前面，知识库助手显示在单独的分组中。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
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
  picker.options = [
    {id: 'personal', title: '我的助手'},
    {id: 'sales', title: '销售助手'},
    {id: 'shop', title: '商店客服', kind: 'knowledge'},
    {id: 'hr', title: '人事制度', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
