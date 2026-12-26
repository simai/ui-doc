// La page affiche un serveur. L’hôte répond à navigation.load avec le menu de cet objet dans `context`. Le menu apparaît dans la deuxième colonne.
AdminDemo.serve(AdminDemo.host({context: true}));
document.querySelector('#menu').addEventListener('sf-admin-menu-navigate', (event) => {
  AdminDemo.log(`Navigation: ${event.detail.href}`);
});
