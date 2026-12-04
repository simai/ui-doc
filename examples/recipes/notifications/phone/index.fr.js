(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: 'Nouvelle commande 1042', supporting: '3 490 € · 5 Il y a quelques minutes,', icon: 'shopping_bag'},
    {id: 'n2', text: 'Réponse du client', supporting: 'Commande 1038 · Il y a une heure', icon: 'chat'},
    {id: 'n3', text: 'Le certificat expire dans 5 jours', supporting: 'vent-du-nord.example · hier', icon: 'warning'},
  ], options: {hasMore: false}});
})();
