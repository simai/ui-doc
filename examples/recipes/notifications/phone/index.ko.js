(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-notify')?.setItems({items: [
    {id: 'n1', text: '새 주문 1042', supporting: '3,490 RUB · 5 1분 전', icon: 'shopping_bag'},
    {id: 'n2', text: '구매자의 답변', supporting: '주문 1038 · 1시간 전', icon: 'chat'},
    {id: 'n3', text: '인증서 만료까지 5일', supporting: 'nord-wind.ru · 어제의', icon: 'warning'},
  ], options: {hasMore: false}});
})();
