// Während die Antwort entsteht, erscheint an ihrer Stelle der aktuelle Arbeitsschritt.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-waiting');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {id: 'msg_04', role: 'assistant', status: 'running', stage: 'writing'};
};

initialize();
