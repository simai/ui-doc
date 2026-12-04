(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: 'Entrega por transportadora', caption: 'Escolha uma janela de entrega conveniente', price: 'R$ 350,00', term: '2–3 dias'},
    {value: 'pickup', label: 'Ponto de retirada', caption: 'Mais de 2.000 locais', price: 'R$ 150,00', term: '1–2 dias'},
  ];
})();
