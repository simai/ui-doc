(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-demo="do"]').setItems({items: [
    {id: 'theme', text: 'Scegli un design', supporting: 'Fatto', icon: 'check_circle'},
    {id: 'logo', text: 'Aggiungi un logo', supporting: '2 minuti', icon: 'radio_button_unchecked'},
    {id: 'domain', text: 'Connetti un dominio', supporting: '5 minuti', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
