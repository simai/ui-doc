// As próprias palavras da aplicação: um erro que pode ser tentado novamente e um limite gasto.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const failed = document.querySelector('#chat-message-failed');
  const limit = document.querySelector('#chat-message-limit');
  if (!failed || !limit || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  // A janela de bate-papo marca sua última resposta, então, uma mensagem sozinha recebe a marca de sua página.
  failed.classList.add('sf-chat-message--last');
  failed.message = {id: 'msg_07', role: 'assistant', status: 'failed', text: 'Não foi possível obter a resposta.'};
  limit.message = {id: 'msg_06', role: 'assistant', status: 'limit', text: 'Você atingiu o limite mensal de perguntas.', limit_resets_at: '2026-12-01T00:00:00Z'};
};

initialize();
