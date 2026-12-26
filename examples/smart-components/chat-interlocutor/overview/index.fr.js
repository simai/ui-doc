// Le serveur fournit les interlocuteurs. Le composant les affiche et signale le choix. L’hôte ouvre la conversation, puis définit `value`.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-overview');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'Mon assistant'},
    {id: 'sales', title: 'Assistant commercial'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
