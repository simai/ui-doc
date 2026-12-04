// Si solo hay un interlocutor, se muestra su nombre y el botón queda inactivo.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-single');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [{id: 'personal', title: 'Mi asistente'}];
};

initialize();
