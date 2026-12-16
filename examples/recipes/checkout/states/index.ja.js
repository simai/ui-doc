(async () => {
  const delivery = [
    {value: 'courier', label: '配送で', caption: '快適な間隔で運ぶ。', price: '350 円', term: '2–3 日々'},
    {value: 'pickup', label: '発行点', caption: 'もっと 2 000 か所の国内拠点', price: '150 円', term: '1–2 日々', badge: '利益'},
    {value: 'post', label: '日本郵便', caption: '最寄りの営業所まで', price: '290 円', term: '5–9 日々'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: 'この住所は配送対象外です'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: 'オンラインでカードで', caption: '平和, Visa, Mastercard'},
    {value: 'sbp', label: 'QR コード決済', caption: '銀行アプリ経由'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: '速達', caption: '本日 22:00, 東京都内のみ', price: '690 円', term: '今日'},
    {value: 'locker', label: '宅配ロッカー', caption: '受取コードで取り出せます', price: '120 円', term: '1–2 日々'},
    {value: 'self', label: '店舗で受け取り', caption: '東京都千代田区丸の内, 12', price: '無料', term: '明日'},
  ]);
})();
