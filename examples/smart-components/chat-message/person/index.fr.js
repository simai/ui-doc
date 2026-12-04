// Dans une conversation entre personnes, les messages reçus sont alignés du côté de départ et vos messages du côté opposé.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const theirs = document.querySelector('#chat-message-person');
  const own = document.querySelector('#chat-message-person-own');
  if (!theirs || !own || theirs.dataset.exampleReady === 'true') return;
  theirs.dataset.exampleReady = 'true';
  theirs.message = {
    id: 41,
    body: 'Pouvez-vous consulter le planning',
    authorName: 'Anne Martin',
    files: [{id: 7, name: 'Planning.xlsx', size: 20480, state: 'ready', downloadUrl: '/files/7'}],
  };
  theirs.display = {own: false, first: true, last: true, showName: true};
  own.message = {id: 42, body: 'D’accord, je vais le consulter', authorName: 'Vous', isEdited: true};
  own.display = {own: true, first: true, last: true};
};

initialize();
