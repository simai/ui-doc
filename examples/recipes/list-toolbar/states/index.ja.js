(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    'すべての商品', '自分の下書き', '在庫なし', '11月の割引', 'ニュース', 'より高価 2,000円', '写真なし', '説明なし', 'チーズと皿',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
