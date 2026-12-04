// The host's own words: an error that can be retried, and a spent limit.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const failed = document.querySelector('#chat-message-failed');
  const limit = document.querySelector('#chat-message-limit');
  if (!failed || !limit || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  // The chat window marks its latest answer so; a message alone gets the mark from its page.
  failed.classList.add('sf-chat-message--last');
  failed.message = {id: 'msg_07', role: 'assistant', status: 'failed', text: 'Could not get a response.'};
  limit.message = {id: 'msg_06', role: 'assistant', status: 'limit', text: 'You have reached the monthly question limit.', limit_resets_at: '2026-12-01T00:00:00Z'};
};

initialize();
