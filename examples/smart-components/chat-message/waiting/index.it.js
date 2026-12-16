// Durante la composizione della risposta, al suo posto appare una riga che indica la fase corrente.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-waiting');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {id: 'msg_04', role: 'assistant', status: 'running', stage: 'writing'};
};

initialize();
