// Se è disponibile un solo interlocutore, il pulsante ne mostra il nome e rimane inattivo.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-single');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [{id: 'personal', title: 'Il mio assistente'}];
};

initialize();
