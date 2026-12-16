(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: 'تم استلام الطلب', text: '12 نوفمبر, 10:14'},
      {label: 'جُهّز في المستودع', text: '12 نوفمبر, 15:40'},
      {label: 'سُلّم إلى شركة الشحن', text: 'متوقع 15 نوفمبر'},
      {label: 'تم الاستلام'},
    ];
  });
})();
