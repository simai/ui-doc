// Un gruppo comprimibile emette sf-menu-toggle con il proprio ID. In assenza di collapsible, toggle(id) risponde con il motivo fixed. L’esempio annulla sf-menu-navigate e lo registra per mantenere i link nella pagina.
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
