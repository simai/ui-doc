// A página mostra um servidor: o host responde navigation.load with
// `context` contém o menu desse objeto, exibido na segunda coluna.
AdminDemo.serve(AdminDemo.host({context: true}));
document.querySelector('#menu').addEventListener('sf-admin-menu-navigate', (event) => {
  AdminDemo.log(`Navegação: ${event.detail.href}`);
});
