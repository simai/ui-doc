(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: 'Scegli un design', supporting: 'Fatto', icon: 'check_circle'},
    {id: 'logo', text: 'Aggiungi un logo', supporting: 'Fatto', icon: 'check_circle'},
    {id: 'page', text: 'Crea la prima pagina', supporting: 'Fatto', icon: 'check_circle'},
    {id: 'domain', text: 'Collegare un dominio al negozio', supporting: '5 minuti', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Invitare i compagni di squadra', supporting: '1 minuto', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
