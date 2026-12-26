// Gespräch zwischen Personen: fremde Nachrichten am Zeilenanfang,
// eigene am Zeilenende.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const theirs = document.querySelector('#chat-message-person');
  const own = document.querySelector('#chat-message-person-own');
  if (!theirs || !own || theirs.dataset.exampleReady === 'true') return;
  theirs.dataset.exampleReady = 'true';
  theirs.message = {
    id: 41,
    body: 'Bitte schauen Sie sich den Zeitplan an',
    authorName: 'Anna Becker',
    files: [{id: 7, name: 'Zeitplan.xlsx', size: 20480, state: 'ready', downloadUrl: '/files/7'}],
  };
  theirs.display = {own: false, first: true, last: true, showName: true};
  own.message = {id: 42, body: 'Gern, ich schaue ihn mir an', authorName: 'Sie', isEdited: true};
  own.display = {own: true, first: true, last: true};
};

initialize();
