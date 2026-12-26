(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-state="none"]').setItems({items: [
    {id: 'theme', text: 'Design auswählen', supporting: '1 Minute', icon: 'radio_button_unchecked'},
    {id: 'logo', text: 'Logo hinzufügen', supporting: '2 Minuten', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Domain verbinden', supporting: '5 Minuten', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
