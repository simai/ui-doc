// ホストがメッセージを手渡します。システムがそれを取得し、その人物が何をしたかを報告します。ここでは何も追加されていません。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-overview');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {
    id: 'msg_03',
    role: 'assistant',
    status: 'completed',
    verification: 'verified',
    html: '<h2>休暇</h2><p>ロシアの年次有給休暇 — <strong>28暦日</strong>[1]. 休暇時期の変更は申請制です[2].</p><ul><li>条文： <code>ロシア連邦労働法典第115条</code></li></ul>',
    text: 'ロシアの年次有給休暇 — 28暦日[1]. 休暇時期の変更は申請制です[2].',
    sources: [
      {n: 1, kind: 'base', title: '休暇規程', excerpt: '従業員には年次有給休暇が付与されます。日数： 28暦日.'},
      {n: 2, kind: 'web', title: 'ロシア連邦労働法典第124条'},
    ],
    summary: {text: '確認した出典： 2 情報源、回答を確認'},
  };
};

initialize();
