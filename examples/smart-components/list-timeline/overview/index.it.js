// «Mostra altro» emette sf-list-timeline-load-more. La pagina imposta loading, aggiunge le voci a items e rimuove has-more quando ha esaurito i risultati. Un link emette prima sf-list-timeline-navigate; in questo esempio la navigazione viene annullata.
const OLDER = [
  {id: 'php', time: '2026-10-20T15:30:00+03:00', icon: 'tune', title: 'PHP 8.3 è attivo sul sito', actor: 'Anna'},
  {id: 'server', time: '2026-10-19T09:00:00+03:00', status: 'success', title: 'Il server è collegato al pannello', actor: 'Programma di installazione'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-timeline');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const timeline = document.querySelector('#timeline-overview');
  timeline.addEventListener('sf-list-timeline-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-timeline-navigate', event.detail);
  });
  timeline.addEventListener('sf-list-timeline-load-more', (event) => {
    docara.example.log('sf-list-timeline-load-more', event.detail);
    timeline.loading = true;
    setTimeout(() => {
      timeline.items = [...timeline.items, ...OLDER];
      timeline.loading = false;
      timeline.hasMore = false;
    }, 800);
  });
};

initialize();
