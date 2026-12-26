// Los asistentes personales aparecen primero. Los de las bases de conocimiento llevan su propio encabezado.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'Mi asistente'},
    {id: 'sales', title: 'Asistente de ventas'},
    {id: 'shop', title: 'Soporte de la tienda', kind: 'knowledge'},
    {id: 'hr', title: 'Normativa de recursos humanos', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
