(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: 'Nuevo pedido 1042', supporting: '34,90 € · 5 minutos antes', icon: 'shopping_bag'},
    {id: 'n2', text: 'Respuesta del cliente', supporting: 'Pedido 1038 · hace una hora', icon: 'chat'},
    {id: 'n3', text: 'El certificado caduca en 5 días', supporting: 'nord-wind.example · ayer', icon: 'warning'},
  ], options: {hasMore: false}});
})();
