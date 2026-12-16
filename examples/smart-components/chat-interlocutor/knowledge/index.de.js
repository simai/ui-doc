// Own assistants first, knowledge-base assistants under their own heading.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'Mein Assistent'},
    {id: 'sales', title: 'Vertriebsassistent'},
    {id: 'shop', title: 'Shop-Support', kind: 'knowledge'},
    {id: 'hr', title: 'Personalrichtlinien', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
