// L’intestazione mostra il percorso, un collegamento diretto e «Altre azioni» (⋯). La scheda dei
// dettagli si modifica come un’unica sezione. La cronologia si affianca ai dettagli su schermi ampi e
// scende sotto su quelli stretti.
const initialize = async () => {
  await Promise.all(['sf-menu-context', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  menu.entries = [
    {id: 'copy', text: 'Indirizzo copia', icon: 'content_copy'},
    {id: 'stop', text: 'Ferma', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Elimina sito', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
};

initialize();
