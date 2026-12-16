// Un lien émet sf-list-attention-navigate, un événement annulable qui permet au routeur
// de gérer la navigation. Un bouton émet sf-list-attention-apply. La page effectue
// alors l’opération et met la liste à jour.
const initialize = async () => {
  await customElements.whenDefined('sf-list-attention');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const list = document.querySelector('sf-list-attention');
  list.addEventListener('sf-list-attention-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-attention-navigate', event.detail);
  });
  list.addEventListener('sf-list-attention-apply', (event) => {
    docara.example.log('sf-list-attention-apply', event.detail);
    if (event.detail.action === 'restart') list.items = list.items.filter((item) => item.id !== event.detail.id);
  });
};

initialize();
