(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: '주문 접수', text: '11월 12일, 10:14'},
    {label: '포장 완료', text: '재고 부족으로 취소', state: 'error'},
    {label: '배송사에 인계', state: 'skipped'},
    {label: '수령 완료', state: 'skipped'},
  ];
})();
