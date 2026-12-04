// El servidor proporciona los interlocutores. El elemento muestra las opciones y comunica la elección. El host inicia la conversación y actualiza value.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-overview');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'Mi asistente'},
    {id: 'sales', title: 'Asistente de ventas'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
