(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: '配送で', caption: '快適な間隔で運ぶ。', price: '350 円', term: '2–3 日々'},
    {value: 'pickup', label: '発行点', caption: 'もっと 2 000 ポイント', price: '150 円', term: '1–2 日々'},
  ];
})();
