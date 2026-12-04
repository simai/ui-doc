(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: 'Novo pedido 1042', supporting: 'R$ 3.490,00 · 5 minutos atrás', icon: 'shopping_bag'},
    {id: 'n2', text: 'Resposta do cliente', supporting: 'Pedido 1038 · há uma hora', icon: 'chat'},
    {id: 'n3', text: 'Certificado expira em 5 dias', supporting: 'nord-wind.ru · Ontem', icon: 'warning'},
  ], options: {hasMore: false}});
})();
