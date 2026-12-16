// 一方の当事者は、選択ではなく、名前である。ボタンは無効になっている。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-single');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [{id: 'personal', title: 'わたしの助手'}];
};

initialize();
