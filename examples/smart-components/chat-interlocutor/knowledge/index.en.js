// Own assistants first, knowledge-base assistants under their own heading.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'My assistant'},
    {id: 'sales', title: 'Sales assistant'},
    {id: 'shop', title: 'Store support', kind: 'knowledge'},
    {id: 'hr', title: 'HR policies', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
