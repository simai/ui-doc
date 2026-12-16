(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: '在线银行卡支付', caption: 'Mir、Visa、Mastercard'},
      {value: 'sbp', label: '俄罗斯快速支付系统（SBP）', caption: '通过手机银行付款'},
      {value: 'cash', label: '货到付款', caption: '收货时向配送员付现金或刷卡'},
    ];
  });
})();
