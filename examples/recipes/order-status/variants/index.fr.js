(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: 'La commande a été prise.', text: '12 novembre, 10:14'},
    {label: 'Fabriqué sur site.', text: 'Annulé : aucun article disponible.', state: 'error'},
    {label: 'Livré à la livraison.', state: 'skipped'},
    {label: 'Reçu.', state: 'skipped'},
  ];
})();
