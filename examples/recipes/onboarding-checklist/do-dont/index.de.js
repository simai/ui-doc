(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-demo="do"]').setItems({items: [
    {id: 'theme', text: 'Design auswählen', supporting: 'Erledigt', icon: 'check_circle'},
    {id: 'logo', text: 'Logo hinzufügen', supporting: '2 Minuten', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Domain verbinden', supporting: '5 Minuten', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
