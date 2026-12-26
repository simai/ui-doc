// Mientras se escribe la respuesta, se muestra en su lugar la etapa actual.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-waiting');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {id: 'msg_04', role: 'assistant', status: 'running', stage: 'writing'};
};

initialize();
