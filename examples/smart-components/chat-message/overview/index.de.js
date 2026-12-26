// Der Host übergibt die Nachricht. Das Element zeigt sie an und meldet
// die Aktionen des Benutzers. Es lädt selbst keine Daten.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-overview');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {
    id: 'msg_03',
    role: 'assistant',
    status: 'completed',
    verification: 'verified',
    html: '<h2>Urlaub</h2><p>Das Beispiel zum russischen Arbeitsrecht nennt <strong>28 Kalendertage</strong> Jahresurlaub[1]. Eine Übertragung erfolgt auf Antrag[2].</p><ul><li>Russisches Arbeitsgesetzbuch, <code>Art. 115</code></li></ul>',
    text: 'Das Beispiel zum russischen Arbeitsrecht nennt 28 Kalendertage Jahresurlaub[1]. Eine Übertragung erfolgt auf Antrag[2].',
    sources: [
      {n: 1, kind: 'base', title: 'Urlaubsregelung', excerpt: 'Im Beispiel werden 28 Kalendertage bezahlter Jahresurlaub genannt.'},
      {n: 2, kind: 'web', title: 'Russisches Arbeitsgesetzbuch, Art. 124'},
    ],
    summary: {text: 'Zwei Quellen gefunden und Antwort geprüft'},
  };
};

initialize();
