(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: 'Neue Bestellung 1042', supporting: '34,90 € · vor 5 Minuten', icon: 'shopping_bag'},
    {id: 'n2', text: 'Antwort eines Kunden', supporting: 'Bestellung 1038 · vor einer Stunde', icon: 'chat'},
    {id: 'n3', text: 'Zertifikat läuft in 5 Tagen ab', supporting: 'nord-wind.ru · gestern', icon: 'warning'},
  ], options: {hasMore: false}});
})();
