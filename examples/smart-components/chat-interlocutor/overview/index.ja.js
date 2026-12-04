// サーバーは参加者の一覧を表示します。この機能は、参加者のみを表示し、選択内容を報告します。ホストが会話を開始し、その後 `value` を入力します。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-overview');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'わたしの助手'},
    {id: 'sales', title: '販売部門のアシスタント'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
