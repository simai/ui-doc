// Primeiro, os próprios assistentes, assistentes de base de conhecimento sob seu próprio título.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'Meu assistente'},
    {id: 'sales', title: 'Assistente de vendas'},
    {id: 'shop', title: 'Suporte para a loja', kind: 'knowledge'},
    {id: 'hr', title: 'Normas de recursos humanos', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
