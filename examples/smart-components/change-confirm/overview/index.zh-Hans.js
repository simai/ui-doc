document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-confirm-change').then(() => {
  SF.language.register('sf-confirm-change', 'zh-Hans', {
    "accept-text": "确认",
    "accepted-text": "已应用",
    "accepting-text": "正在应用…",
    "after-text": "变更后",
    "before-text": "原值",
    "changes-label": "待确认的变更",
    "decline-text": "拒绝",
    "declining-text": "正在拒绝…",
    "empty-value-text": "空",
    "expired-text": "确认已过期",
    "until-text": "请在 {time} 前确认"
  });
});

// 卡片只发出事件并等待，不自行应用更改。此页模拟宿主稍后返回结果，再设置最终状态。
const initialize = async () => {
  await customElements.whenDefined('sf-confirm-change');
  const card = document.querySelector('#change-confirm-overview');
  if (!card || card.dataset.exampleReady === 'true') return;
  card.dataset.exampleReady = 'true';
  card.addEventListener('sf-confirm-change-answer', (event) => { setTimeout(() => { card.state = event.detail.accepted ? 'accepted' : 'declined'; }, 800); });
};

initialize();
