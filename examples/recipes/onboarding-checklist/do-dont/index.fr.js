(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-demo="do"]').setItems({items: [
    {id: 'theme', text: 'Choisir un format.', supporting: 'Terminé', icon: 'check_circle'},
    {id: 'logo', text: 'Ajouter le logo.', supporting: '2 minutes', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Connecter le domaine', supporting: '5 minutes', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
