// يوفّر الخادم القائمة ويبدأ المضيف المحادثة بعد اختيار المحاوَر.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-overview');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'مساعدي'},
    {id: 'sales', title: 'مساعد المبيعات'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
