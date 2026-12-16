// Illustrations du jeu de documentation D22, conservées avec l’exemple.
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: 'Boutique', caption: 'Catalogue, panier et paiement', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: 'Site de l’entreprise', caption: 'Services, projets et contact', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: 'Documentation', caption: 'Articles avec recherche et sommaire', image: 'assets/document-06-16x9.svg'}]));
});
