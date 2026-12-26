// Pictures of the documentation set (D22), kept beside the example.
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: 'Store', caption: 'Catalog, cart and payments', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: 'Company website', caption: 'Services, projects and contact information', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: 'Documentation', caption: 'Searchable articles with a table of contents', image: 'assets/document-06-16x9.svg'}]));
});
