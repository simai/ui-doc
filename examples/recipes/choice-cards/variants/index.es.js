// Imágenes del conjunto de documentación (D22) incluidas junto al ejemplo.
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: 'Tienda', caption: 'Catálogo, cesta y pago', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: 'Sitio corporativo', caption: 'Servicios, proyectos y contacto', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: 'Documentación', caption: 'Artículos con buscador e índice', image: 'assets/document-06-16x9.svg'}]));
});
