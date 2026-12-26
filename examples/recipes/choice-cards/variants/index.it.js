// Le immagini del set di documentazione (D22) sono conservate accanto all’esempio.
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: 'Negozio', caption: 'Catalogo, carrello e pagamenti', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: 'Sito web della società', caption: 'Servizi, progetti e informazioni di contatto', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: 'Documentazione', caption: 'Articoli ricercabili con una tabella dei contenuti', image: 'assets/document-06-16x9.svg'}]));
});
