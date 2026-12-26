(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-state="none"]').setItems({items: [
    {id: 'theme', text: 'Choisir un format.', supporting: '1 une minute', icon: 'radio_button_unchecked'},
    {id: 'logo', text: 'Ajouter le logo.', supporting: '2 minutes', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Connecter le domaine', supporting: '5 minutes', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
