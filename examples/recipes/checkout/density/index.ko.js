(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: '온라인 카드 결제', caption: '미르, Visa, Mastercard'},
      {value: 'sbp', label: '간편 계좌이체', caption: '은행 앱으로 결제'},
      {value: 'cash', label: '수령 시 결제', caption: '배달원에게 현금 또는 카드로 결제'},
    ];
  });
})();
