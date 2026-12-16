// L’hôte fournit le texte de deux cas : un échec qui autorise une nouvelle tentative et un quota atteint.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const failed = document.querySelector('#chat-message-failed');
  const limit = document.querySelector('#chat-message-limit');
  if (!failed || !limit || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  // La fenêtre de chat marque ainsi sa dernière réponse. Pour un message isolé, la page fournit ce marqueur.
  failed.classList.add('sf-chat-message--last');
  failed.message = {id: 'msg_07', role: 'assistant', status: 'failed', text: 'Impossible d’obtenir une réponse.'};
  limit.message = {id: 'msg_06', role: 'assistant', status: 'limit', text: 'Quota mensuel de questions atteint.', limit_resets_at: '2026-12-01T00:00:00Z'};
};

initialize();
