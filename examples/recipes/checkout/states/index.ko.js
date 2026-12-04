(async () => {
  const delivery = [
    {value: 'courier', label: '택배 배송', caption: '원하는 시간대에 배송합니다', price: '350 RUB', term: '2~3일'},
    {value: 'pickup', label: '방문 수령', caption: '전국 2,000개 이상의 지점', price: '150 RUB', term: '1~2일', badge: '할인'},
    {value: 'post', label: '러시아 우체국', caption: '가까운 우체국으로 배송', price: '290 RUB', term: '5~9일'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: '이 주소로는 배송하지 않습니다'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: '온라인 카드 결제', caption: '미르, Visa, Mastercard'},
    {value: 'sbp', label: '간편 계좌이체', caption: '은행 앱으로 결제'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: '특급 배송', caption: '오늘 마감 시간 22:00, 모스크바만 가능', price: '690 RUB', term: '오늘'},
    {value: 'locker', label: '무인 보관함', caption: '인증 코드로 수령', price: '120 RUB', term: '1~2일'},
    {value: 'self', label: '매장 방문 수령', caption: '모스크바 포크롭카 거리, 12', price: '무료', term: '내일'},
  ]);
})();
