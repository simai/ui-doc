(async () => {
  const delivery = [
    {value: 'courier', label: '택배 배송', caption: '원하는 시간대에 배송합니다', price: '350 RUB', term: '2~3일'},
    {value: 'pickup', label: '방문 수령', caption: '전국 2,000개 이상의 지점', price: '150 RUB', term: '1~2일', badge: '할인'},
    {value: 'post', label: '러시아 우체국', caption: '가까운 우체국으로 배송', price: '290 RUB', term: '5~9일'},
  ];
  const payment = [
    {value: 'card', label: '온라인 카드 결제', caption: '미르, Visa, Mastercard'},
    {value: 'sbp', label: '간편 계좌이체', caption: '은행 앱으로 결제'},
    {value: 'cash', label: '수령 시 결제', caption: '배달원에게 현금 또는 카드로 결제'},
  ];
  const GOODS = 4720;
  const money = (value) => value.toLocaleString('ko-KR') + ' RUB';
  // 숨겨진 단계의 구성 요소는 해당 단계를 열 때 로드합니다. 현재 보이는 요소만 기다립니다.
  await Promise.all(['sf-steps', 'sf-input-choice', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const steps = $('#checkout-steps');
  const next = $('#next');
  const back = $('#back');
  const narrow = matchMedia('(width < 44rem)');
  let current = 1;
  let total = GOODS + 350;

  $('#delivery').items = delivery;
  $('#payment').setAttribute('items', JSON.stringify(payment));

  const render = () => {
    document.querySelectorAll('[data-step]').forEach((section) => { section.hidden = Number(section.dataset.step) !== current; });
    steps.setAttribute('current', String(current));
    back.hidden = current === 0;
    const word = current === 3 ? '주문하기' : '다음';
    // 휴대전화에서는 주문 요약 열을 숨기고 기본 버튼에 합계를 표시합니다.
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // 숨겨진 단계의 요약은 단계를 열 때 로드합니다. 영역이 표시된 뒤 데이터를 전달합니다.
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    $('#confirm-list').items = [
      {label: '배송', value: '택배 배송, 11월 18일'},
      {label: '주소', value: '모스크바 포크롭카 거리, 12, 호. 4'},
      {label: '수령인', value: '이리나 코토바, +82 10-0000-0000'},
      {label: '결제', value: '온라인 카드 결제'},
    ];
  };

  $('#delivery').addEventListener('change', () => {
    const chosen = delivery.find((item) => item.value === $('#delivery').value);
    if (!chosen) return;
    const price = Number(chosen.price.replace(/\D/g, '')) || 0;
    total = GOODS + price;
    $('#sum-delivery').textContent = chosen.price;
    $('#sum-total').textContent = money(total);
    render();
  });
  steps.addEventListener('sf-steps-change', (event) => {
    const index = event.detail?.current ?? event.detail?.index;
    if (index != null) { current = Number(index); render(); }
  });
  next.addEventListener('click', () => {
    if (current < 3) { current += 1; render(); return; }
    SF.notify({status: 'success', title: '주문 № 48 215 주문 접수', text: '상세 내용을 이메일로 보냈습니다.'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
