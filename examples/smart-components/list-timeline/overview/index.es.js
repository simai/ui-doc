// “Mostrar más” pregunta sf-list-timeline-load-more; el host establece carga, añade la página siguiente a los elementos y limpia has-more Cuando no hay ninguna. Un enlace de título pregunta sf-list-timeline-navigate primero; aquí se cancela.
const OLDER = [
  {id: 'php', time: '2026-10-20T15:30:00+03:00', icon: 'tune', title: 'PHP 8.3 habilitado para el sitio', actor: 'Ana'},
  {id: 'server', time: '2026-10-19T09:00:00+03:00', status: 'success', title: 'Servidor conectado a la panel', actor: 'Instalador'},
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
