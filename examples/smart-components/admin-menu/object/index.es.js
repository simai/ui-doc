// La página muestra un servidor. El host responde a navigation.load con context y el menú de ese servidor aparece en la segunda columna.
AdminDemo.serve(AdminDemo.host({context: true}));
document.querySelector('#menu').addEventListener('sf-admin-menu-navigate', (event) => {
  AdminDemo.log(`Navegación: ${event.detail.href}`);
});
