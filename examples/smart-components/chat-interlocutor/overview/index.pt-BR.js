// O servidor lista os interlocutores; o elemento apenas os mostra e relata
// a escolha. A aplicação inicia a conversa e atualiza `value`.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-overview');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'Meu assistente'},
    {id: 'sales', title: 'Assistente de vendas'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
