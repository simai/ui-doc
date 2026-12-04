// Pictures of the documentation set (D22), kept beside the example.
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: 'Onlineshop', caption: 'Katalog, Warenkorb und Zahlung', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: 'Unternehmenswebsite', caption: 'Leistungen, Projekte und Kontakt', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: 'Dokumentation', caption: 'Artikel mit Suche und Inhaltsverzeichnis', image: 'assets/document-06-16x9.svg'}]));
});
