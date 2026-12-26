// 自身のアシスタントを最初に、そして、知識ベースのアシスタントを別の項目に。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'わたしの助手'},
    {id: 'sales', title: '販売部門のアシスタント'},
    {id: 'shop', title: '店のサポート', kind: 'knowledge'},
    {id: 'hr', title: 'スタッフ規則', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
