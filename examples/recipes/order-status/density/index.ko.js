(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: '주문 접수', text: '11월 12일, 10:14'},
      {label: '포장 완료', text: '11월 12일, 15:40'},
      {label: '배송사에 인계', text: '11월 15일 예정'},
      {label: '수령 완료'},
    ];
  });
})();
