// In una conversazione fra persone, i messaggi ricevuti si allineano al margine iniziale, i propri a quello opposto.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const theirs = document.querySelector('#chat-message-person');
  const own = document.querySelector('#chat-message-person-own');
  if (!theirs || !own || theirs.dataset.exampleReady === 'true') return;
  theirs.dataset.exampleReady = 'true';
  theirs.message = {
    id: 41,
    body: 'Puoi controllare il calendario',
    authorName: 'Anna Martini',
    files: [{id: 7, name: 'Calendario.xlsx', size: 20480, state: 'ready', downloadUrl: '/files/7'}],
  };
  theirs.display = {own: false, first: true, last: true, showName: true};
  own.message = {id: 42, body: 'D’accordo, lo controllo', authorName: 'Tu', isEdited: true};
  own.display = {own: true, first: true, last: true};
};

initialize();
