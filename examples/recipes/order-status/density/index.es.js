(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: 'Pedido recibido', text: '12 de noviembre, 10:14'},
      {label: 'Preparado en el almacén', text: '12 de noviembre, 15:40'},
      {label: 'Entregado al transportista', text: 'entrega prevista el 15 de noviembre'},
      {label: 'Recibido'},
    ];
  });
})();
