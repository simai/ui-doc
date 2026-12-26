// Die Anwendung verarbeitet die Antwort und setzt das Ergebnis.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm-change');
  const card = document.querySelector('#change-confirm-overview');
  if (!card || card.dataset.exampleReady === 'true') return;
  card.dataset.exampleReady = 'true';
  card.addEventListener('sf-confirm-change-answer', (event) => { setTimeout(() => { card.state = event.detail.accepted ? 'accepted' : 'declined'; }, 800); });
};

initialize();
