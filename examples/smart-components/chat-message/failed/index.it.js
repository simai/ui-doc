// L’applicazione fornisce i testi per due casi: un errore dopo il quale si può riprovare e il raggiungimento del limite di richieste.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const failed = document.querySelector('#chat-message-failed');
  const limit = document.querySelector('#chat-message-limit');
  if (!failed || !limit || failed.dataset.exampleReady === 'true') return;
  failed.dataset.exampleReady = 'true';
  // La finestra di chat contrassegna così l’ultima risposta. Per un messaggio isolato è la pagina a fornire l’indicatore.
  failed.classList.add('sf-chat-message--last');
  failed.message = {id: 'msg_07', role: 'assistant', status: 'failed', text: 'Impossibile ottenere una risposta.'};
  limit.message = {id: 'msg_06', role: 'assistant', status: 'limit', text: 'Limite mensile di domande raggiunto.', limit_resets_at: '2026-12-01T00:00:00Z'};
};

initialize();
