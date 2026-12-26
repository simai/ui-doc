// يظهر المساعدون الشخصيون أولًا، يليهم مساعدو قواعد المعرفة.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'مساعدي'},
    {id: 'sales', title: 'مساعد المبيعات'},
    {id: 'shop', title: 'دعم المتجر', kind: 'knowledge'},
    {id: 'hr', title: 'لوائح شؤون الموظفين', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
