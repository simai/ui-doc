(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-state="none"]').setItems({items: [
    {id: 'theme', text: 'Choose a design', supporting: '1 minute', icon: 'radio_button_unchecked'},
    {id: 'logo', text: 'Add a logo', supporting: '2 minutes', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Connect a domain', supporting: '5 minutes', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
