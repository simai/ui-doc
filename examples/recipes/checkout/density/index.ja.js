(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: 'オンラインでカードで', caption: '平和, Visa, Mastercard'},
      {value: 'sbp', label: 'QR コード決済', caption: '銀行アプリ経由'},
      {value: 'cash', label: '商品受け取り時', caption: '配達時に現金またはカードで支払い'},
    ];
  });
})();
