// La pagina mostra un server. L’applicazione risponde a navigation.load con il menu dell’oggetto in `context`. Il menu appare nella seconda colonna.
AdminDemo.serve(AdminDemo.host({context: true}));
document.querySelector('#menu').addEventListener('sf-admin-menu-navigate', (event) => {
  AdminDemo.log(`Navigazione: ${event.detail.href}`);
});
