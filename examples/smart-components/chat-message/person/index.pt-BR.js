// Uma conversa entre as pessoas: a outra pessoa no lado de início, a sua própria
// mensagem no lado final.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const theirs = document.querySelector('#chat-message-person');
  const own = document.querySelector('#chat-message-person-own');
  if (!theirs || !own || theirs.dataset.exampleReady === 'true') return;
  theirs.dataset.exampleReady = 'true';
  theirs.message = {
    id: 41,
    body: 'Confira o cronograma, por favor',
    authorName: 'Ana Silva',
    files: [{id: 7, name: 'Cronograma.xlsx', size: 20480, state: 'ready', downloadUrl: '/files/7'}],
  };
  theirs.display = {own: false, first: true, last: true, showName: true};
  own.message = {id: 42, body: 'Certo, vou conferir', authorName: 'Você', isEdited: true};
  own.display = {own: true, first: true, last: true};
};

initialize();
