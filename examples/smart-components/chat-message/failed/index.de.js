// Der Host liefert die Texte für einen wiederholbaren Fehler und ein erreichtes Limit.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const failed = document.querySelector('#chat-message-failed');
  const limit = document.querySelector('#chat-message-limit');
  if (!failed || !limit || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  // Im Chatfenster setzt das Fenster diese Markierung, bei einer einzelnen Nachricht die Seite.
  failed.classList.add('sf-chat-message--last');
  failed.message = {id: 'msg_07', role: 'assistant', status: 'failed', text: 'Die Antwort konnte nicht abgerufen werden.'};
  limit.message = {id: 'msg_06', role: 'assistant', status: 'limit', text: 'Das monatliche Fragenlimit ist erreicht.', limit_resets_at: '2026-12-01T00:00:00Z'};
};

initialize();
