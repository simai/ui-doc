(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    'Todos los productos', 'Mis borradores', 'Sin existencias', 'Ofertas de noviembre', 'Novedades', 'Más de 20,00 €', 'Sin foto', 'Sin descripción', 'Teteras y vajilla',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
