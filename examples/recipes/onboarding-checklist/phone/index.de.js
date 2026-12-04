(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: 'Design auswählen', supporting: 'Erledigt', icon: 'check_circle'},
    {id: 'logo', text: 'Logo hinzufügen', supporting: 'Erledigt', icon: 'check_circle'},
    {id: 'page', text: 'Erste Seite erstellen', supporting: 'Erledigt', icon: 'check_circle'},
    {id: 'domain', text: 'Domain mit der Website des Shops verbinden', supporting: '5 Minuten', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Kollegen einladen', supporting: '1 Minute', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
