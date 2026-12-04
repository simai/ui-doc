(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelectorAll('[data-demo="density-start"]').forEach((list) => list.setItems({items: [
    {id: 'theme', text: 'Choose a design', supporting: 'Done', icon: 'check_circle'},
    {id: 'logo', text: 'Add a logo', supporting: '2 minutes', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Connect a domain', supporting: '5 minutes', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}}));
})();
