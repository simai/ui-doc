(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: 'La commande a été prise.', text: '12 novembre, 10:14'},
      {label: 'Fabriqué sur site.', text: '12 novembre, 15:40'},
      {label: 'Livré à la livraison.', text: 'En attente 15 novembre'},
      {label: 'Reçu.'},
    ];
  });
})();
