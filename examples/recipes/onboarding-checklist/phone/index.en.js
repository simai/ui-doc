(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: 'Choose a design', supporting: 'Done', icon: 'check_circle'},
    {id: 'logo', text: 'Add a logo', supporting: 'Done', icon: 'check_circle'},
    {id: 'page', text: 'Create the first page', supporting: 'Done', icon: 'check_circle'},
    {id: 'domain', text: 'Connect a domain to the store', supporting: '5 minutes', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Invite teammates', supporting: '1 minute', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
