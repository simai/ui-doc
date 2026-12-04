(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: '秋季促销，低至七折', supporting: '已发布 · 11 月 14 日'},
    {id: '2', icon: 'newspaper', text: '福建乌龙茶新品上市', supporting: '草稿 · 11 月 13 日'},
  ];
})();
