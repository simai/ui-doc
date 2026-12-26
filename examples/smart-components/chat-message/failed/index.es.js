// El host aporta los mensajes para el error que permite reintentar y para el límite agotado.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const failed = document.querySelector('#chat-message-failed');
  const limit = document.querySelector('#chat-message-limit');
  if (!failed || !limit || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  // La ventana marca así su respuesta más reciente. Cuando el mensaje se usa por separado, la página proporciona la marca.
  failed.classList.add('sf-chat-message--last');
  failed.message = {id: 'msg_07', role: 'assistant', status: 'failed', text: 'No se pudo obtener una respuesta.'};
  limit.message = {id: 'msg_06', role: 'assistant', status: 'limit', text: 'Has alcanzado el límite mensual de preguntas.', limit_resets_at: '2026-12-01T00:00:00Z'};
};

initialize();
