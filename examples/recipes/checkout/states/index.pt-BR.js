(async () => {
  const delivery = [
    {value: 'courier', label: 'Entrega por transportadora', caption: 'Escolha uma janela de entrega conveniente', price: 'R$ 350,00', term: '2–3 dias'},
    {value: 'pickup', label: 'Ponto de retirada', caption: 'Mais de 2.000 locais em todo o país', price: 'R$ 150,00', term: '1–2 dias', badge: 'Melhor custo-benefício'},
    {value: 'post', label: 'Post russo', caption: 'Recolha em uma agência de correios próxima', price: 'R$ 290,00', term: '5–9 dias'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: 'Indisponível neste endereço'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: 'Pagar online com cartão', caption: 'Elo, Visa, Mastercard'},
    {value: 'sbp', label: 'Sistema de Pagamentos Mais Rápido', caption: 'Use seu aplicativo bancário'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: 'Expresso', caption: 'Hoje às 22:00, Brasília', price: 'R$ 690,00', term: 'Hoje'},
    {value: 'locker', label: 'armário Parcel', caption: 'Digite o código da sua coleção', price: 'R$ 120,00', term: '1–2 dias'},
    {value: 'self', label: 'Coletar da loja', caption: 'Rua Pokrovka, Moscovo, 12', price: 'livre', term: 'Amanhã'},
  ]);
})();
