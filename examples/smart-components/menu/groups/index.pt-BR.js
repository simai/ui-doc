// Um grupo colapsável envia sf-menu-toggle com seu id; um grupo sem colapsibilidade responde com toggle(id) com a recusa "fixed". Os links permanecem na página: no exemplo, cancela sf-menu-navigate e o registra.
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
