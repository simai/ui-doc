(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: '택배 배송', caption: '원하는 시간대에 배송합니다', price: '350 RUB', term: '2~3일'},
    {value: 'pickup', label: '방문 수령', caption: '더 보기 2 000 곳', price: '150 RUB', term: '1~2일'},
  ];
})();
