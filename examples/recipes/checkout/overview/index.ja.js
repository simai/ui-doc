(async () => {
  const delivery = [
    {value: 'courier', label: '配送で', caption: '快適な間隔で運ぶ。', price: '350 円', term: '2–3 日々'},
    {value: 'pickup', label: '発行点', caption: 'もっと 2 000 か所の国内拠点', price: '150 円', term: '1–2 日々', badge: '利益'},
    {value: 'post', label: '日本郵便', caption: '最寄りの営業所まで', price: '290 円', term: '5–9 日々'},
  ];
  const payment = [
    {value: 'card', label: 'オンラインでカードで', caption: '平和, Visa, Mastercard'},
    {value: 'sbp', label: 'QR コード決済', caption: '銀行アプリ経由'},
    {value: 'cash', label: '商品受け取り時', caption: '配達時に現金またはカードで支払い'},
  ];
  const GOODS = 4720;
  const money = (value) => value.toLocaleString('ja-JP') + ' 円';
  // 隠されたステップの要素が、ステップが開かれたときに読み込まれます。目に見える要素だけを待ちます。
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
    const word = current === 3 ? '注文を確定' : '次に';
    // 電話のスピーカーに「ご注文」の音は表示されません。金額がメインのボタンに表示されています。
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // 隠されたステップの概要は、ステップが開示されたときに読み込まれます。データは表示後に提供されます。
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    $('#confirm-list').items = [
      {label: '配送', value: '配送で, 18 11月'},
      {label: 'アドレス', value: '東京都千代田区丸の内, 12, 部屋. 4'},
      {label: '受取人', value: '高橋 由美, +81 90-1234-5678'},
      {label: '支払い', value: 'オンラインでカードで'},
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
    SF.notify({status: 'success', title: '注文 № 48 215 を受け付けました', text: '詳細をメールでお送りしました.'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
