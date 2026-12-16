(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: 'Nuovo ordine 1042', supporting: '3.490,00 € · 5 minuti fa', icon: 'shopping_bag'},
    {id: 'n2', text: 'Risposta del cliente', supporting: 'Ordine 1038 · ora fa', icon: 'chat'},
    {id: 'n3', text: 'Il certificato scade tra 5 giorni', supporting: 'vento-del-nord.example.it · ieri', icon: 'warning'},
  ], options: {hasMore: false}});
})();
