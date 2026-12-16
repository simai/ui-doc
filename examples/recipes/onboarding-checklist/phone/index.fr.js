(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: 'Choisir un format.', supporting: 'Terminé', icon: 'check_circle'},
    {id: 'logo', text: 'Ajouter le logo.', supporting: 'Terminé', icon: 'check_circle'},
    {id: 'page', text: 'Créer la première page.', supporting: 'Terminé', icon: 'check_circle'},
    {id: 'domain', text: 'Connectez un domaine au magasin', supporting: '5 minutes', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Inviter ses collègues.', supporting: '1 une minute', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
