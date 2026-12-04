(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: '가을 할인: 최대 할인율 30 %', supporting: '게시됨 · 11월 14일'},
    {id: '2', icon: 'newspaper', text: '푸젠산 새 우롱차', supporting: '초안 · 11월 13일'},
  ];
})();
