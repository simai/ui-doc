(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    '전체 상품', '내 초안', '창고에 없음', '11월 할인', '뉴스', '더 비싼 2,000 RUB', '사진 없음', '설명 없음', '잔디와 접시',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
