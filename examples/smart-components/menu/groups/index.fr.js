// Replier un groupe émet sf-menu-toggle avec son id. Sans collapsible,
// toggle(id) est refusé avec la raison fixed. Pour conserver l’exemple à l’écran,
// le gestionnaire annule sf-menu-navigate et enregistre l’événement.
const initialize = async () => {
  await customElements.whenDefined('sf-menu');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.querySelectorAll('sf-menu').forEach((menu) => {
    menu.addEventListener('sf-menu-toggle', (event) => {
      docara.example.log('sf-menu-toggle', event.detail);
    });
    menu.addEventListener('sf-menu-navigate', (event) => {
      event.preventDefault();
      docara.example.log('sf-menu-navigate', {id: event.detail.id, href: event.detail.href});
    });
  });
  const menu = document.getElementById('groups-open');
  docara.example.log('toggle("site")', await menu.toggle('site'));
};

initialize();
