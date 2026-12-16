// L’applicazione fornisce il messaggio. Il componente lo visualizza e segnala le azioni dell’utente. Questo esempio non carica dati.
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
    html: '<h2>Ferie</h2><p>Ferie annuali — <strong>28 giorni di calendario</strong>[1]. Il rinvio richiede una domanda[2].</p><ul><li>Articolo <code>del codice del lavoro russo 115</code></li></ul>',
    text: 'Ferie annuali — 28 giorni di calendario[1]. Il rinvio richiede una domanda[2].',
    sources: [
      {n: 1, kind: 'base', title: 'Regolamento delle ferie', excerpt: 'Il dipendente ha diritto a ferie annuali retribuite di 28 giorni di calendario.'},
      {n: 2, kind: 'web', title: 'Codice del lavoro russo, articolo 124'},
    ],
    summary: {text: 'Ho trovato 2 fonti e verificato la risposta'},
  };
};

initialize();
