// Il server fornisce gli interlocutori. Il componente li mostra e comunica la scelta. L’applicazione apre la conversazione, poi imposta `value`.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-overview');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'Il mio assistente'},
    {id: 'sales', title: 'Assistente commerciale'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
