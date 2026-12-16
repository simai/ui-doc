// 宿主应用提供消息数据，并处理用户对消息执行的操作。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-overview');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.lang = 'zh-Hans';
  SF.language.register('sf-chat-message', node.lang, {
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
    "code-copy": "复制代码",
    "feedback-ask": "这条回复有什么问题？",
    "feedback-note-label": "评价说明",
    "feedback-note-placeholder": "您可以补充具体原因",
    "feedback-reason-incomplete": "内容不完整",
    "feedback-reason-off-topic": "答非所问",
    "feedback-reason-other": "其他",
    "feedback-reason-wrong": "内容有误",
    "feedback-send": "提交",
    "feedback-skip": "暂时跳过",
    "fold-less": "收起",
    "fold-more": "展开全部",
    "sources-chip": "{count} 个来源",
    "sources-footnote": "来源 {n}",
    "sources-kind-base": "知识库",
    "sources-kind-file": "文件",
    "sources-kind-my-base": "我的知识库",
    "sources-kind-web": "网站",
    "sources-less": "收起",
    "sources-more": "展开全部",
    "sources-preview": "打开来源：{title}",
    "sources-read": "获取于 {date}",
    "sources-title": "来源 {count}",
    "speaker-assistant": "AI",
    "steps-label": "工作步骤",
    "steps-done": "已完成",
    "steps-running": "正在处理",
    "tools-more": "更多",
    "verification-verified": "已根据来源核实",
    "verification-verified-short": "已核实",
    "verification-verified-tail": "（已对照来源）"
  });
  node.message = {
    id: 'msg_03',
    role: 'assistant',
    status: 'completed',
    verification: 'verified',
    html: '<h2>年假</h2><p>年假为 <strong>28 个日历日</strong>[1]。如需调整休假日期，请提交申请[2]。</p><ul><li><code>《俄罗斯联邦劳动法典》第 115 条</code></li></ul>',
    text: '年假为 28 个日历日[1]。如需调整休假日期，请提交申请[2]。',
    sources: [
      {n: 1, kind: 'base', title: '休假规定', excerpt: '员工每年享有 28 个日历日的基本带薪年假。'},
      {n: 2, kind: 'web', title: '《俄罗斯联邦劳动法典》第 124 条'},
    ],
    summary: {text: '已找到两个来源并核实回复'},
  };
};

initialize();
