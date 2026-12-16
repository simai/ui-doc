(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: 'Pedido recibido', text: '12 de noviembre, 10:14'},
    {label: 'Preparado en el almacén', text: 'cancelado: producto agotado', state: 'error'},
    {label: 'Entregado al transportista', state: 'skipped'},
    {label: 'Recibido', state: 'skipped'},
  ];
})();
